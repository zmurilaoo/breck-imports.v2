// Mercado Pago avisa aqui quando uma order (Checkout Pro) ou um payment (Payment Brick) muda. Eventos no painel: "Order (Mercado Pago)" e "Pagamentos".
// A notificação só serve de gatilho: o estado real vem de GET /v1/orders/{id}.
// Order paga → cria o envio na SuperFrete uma única vez por pedido (trava SET NX no Redis).
import { createHmac, timingSafeEqual } from "node:crypto";
import {
  dbReady,
  env,
  json,
  lockKey,
  mercadoPago,
  ORDER_TTL,
  orderKey,
  paymentFromMp,
  paymentFromMpOrder,
  recordPayment,
  redis,
  shipmentKey,
  shippingReady,
  superfrete,
  type StoredOrder,
  type StoredShipment,
} from "./_lib";
import { sendOrderEmail } from "./_email";

/**
 * Confere o header x-signature ("ts=...,v1=...") com a chave secreta do webhook.
 * Manifesto conforme a doc de webhooks do Mercado Pago: "id:{data.id};request-id:{x-request-id};ts:{ts};"
 */
function validSignature(req: Request, dataId: string): boolean {
  // Sem segredo cadastrado: recusa (fail-closed). Configure MP_WEBHOOK_SECRET com a "assinatura secreta" do painel do MP.
  if (!env.mpWebhookSecret) {
    console.error("Webhook do MP recusado: MP_WEBHOOK_SECRET não configurado");
    return false;
  }
  const header = req.headers.get("x-signature") ?? "";
  const parts = Object.fromEntries(header.split(",").map((p) => p.trim().split("=") as [string, string]));
  if (!parts.ts || !parts.v1) return false;
  const requestId = req.headers.get("x-request-id") ?? "";
  const manifest = `id:${dataId.toLowerCase()};request-id:${requestId};ts:${parts.ts};`;
  const expected = createHmac("sha256", env.mpWebhookSecret).update(manifest).digest("hex");
  const a = Buffer.from(expected), b = Buffer.from(parts.v1);
  return a.length === b.length && timingSafeEqual(a, b);
}

const LOCK_TTL = 120; // segundos: tempo máximo de uma tentativa de criar o envio

const missingSender = () =>
  (["name", "address", "district", "city", "state_abbr"] as const).filter((k) => !env.sender[k]);

/** Corpo do POST /api/v0/cart da SuperFrete a partir do pedido gravado */
function cartBody(o: StoredOrder) {
  const c = o.customer;
  const s = env.sender;
  return {
    from: {
      name: s.name,
      address: s.address,
      ...(s.number && { number: s.number }),
      ...(s.complement && { complement: s.complement }),
      district: s.district,
      city: s.city,
      state_abbr: s.state_abbr,
      postal_code: env.originCep,
      ...(s.document && { document: s.document }),
    },
    to: {
      name: c.name,
      address: c.street,
      number: c.number,
      ...(c.complement && { complement: c.complement }),
      district: c.district,
      city: c.city,
      state_abbr: c.state.toUpperCase(),
      postal_code: c.cep.replace(/\D/g, ""),
      document: c.cpf.replace(/\D/g, ""),
      email: c.email,
      ...(c.phone.replace(/\D/g, "").length === 11 && { phone: c.phone.replace(/\D/g, "") }),
    },
    service: o.shipping.id,
    products: o.items.map((i) => ({ name: `${i.name} - Tam. ${i.size}`, quantity: String(i.quantity), unitary_value: i.unitPrice.toFixed(2) })),
    volumes: o.package,
    options: {
      insurance_value: o.subtotal,
      receipt: false,
      own_hand: false,
      non_commercial: env.sfNonCommercial,
      tags: [{ tag: o.reference, url: env.siteUrl }],
    },
    platform: "Breck Imports",
  };
}

export type ShipResult = { shipment?: StoredShipment; skipped?: string };
/** payNow: o dono confirmou pagar a etiqueta agora (painel), até payMax reais. Sem isso, vale SUPERFRETE_AUTO_PAY. */
export type ShipOptions = { payNow?: boolean; payMax?: number };

/** Cria (uma vez) e, se permitido, paga a etiqueta. Lança erro quando vale o Mercado Pago tentar de novo. */
export async function ensureShipment(reference: string, opts: ShipOptions = {}): Promise<ShipResult> {
  if (!dbReady()) return { skipped: "banco de pedidos não configurado" };
  if (!shippingReady()) return { skipped: "SuperFrete não configurada" };

  const raw = await redis<string | null>("GET", orderKey(reference));
  if (!raw) return { skipped: "pedido não encontrado no banco" };
  const order = JSON.parse(raw) as StoredOrder;
  if (!order.package || order.shipping.id === 0) return { skipped: "frete a combinar" };
  const missing = missingSender();
  if (missing.length) return { skipped: `remetente incompleto: ${missing.join(", ")}` };

  let shipment = JSON.parse((await redis<string | null>("GET", shipmentKey(reference))) ?? "null") as StoredShipment | null;

  if (!shipment) {
    // Trava: só uma execução cria o envio. Quem não pega a trava devolve 500 e o MP tenta de novo depois.
    const got = await redis<string | null>("SET", lockKey(reference), "1", "NX", "EX", LOCK_TTL);
    if (got !== "OK") throw new Error(`Envio de ${reference} já está sendo criado por outra execução`);
    try {
      // Confere de novo dentro da trava (outra execução pode ter terminado entre o GET e o SET NX)
      const again = await redis<string | null>("GET", shipmentKey(reference));
      if (again) shipment = JSON.parse(again) as StoredShipment;
      else {
        const cart = (await superfrete("/api/v0/cart", cartBody(order))) as { id: string; price: number; status: string };
        if (!cart?.id) throw new Error(`SuperFrete não devolveu id do envio: ${JSON.stringify(cart)}`);
        shipment = { sfOrderId: cart.id, price: Number(cart.price), status: cart.status ?? "pending", createdAt: new Date().toISOString() };
        // Grava o envio antes de soltar a trava: é isso que impede a etiqueta duplicada
        await redis("SET", shipmentKey(reference), JSON.stringify(shipment), "EX", ORDER_TTL);
        console.log("Envio criado na SuperFrete", reference, cart.id, cart.price);
      }
    } finally {
      await redis("DEL", lockKey(reference)).catch(() => {});
    }
  }

  const payMax = opts.payNow ? Math.min(opts.payMax ?? env.sfAutoPayMax, 300) : env.sfAutoPayMax;
  if (shipment && shipment.status === "pending" && (env.sfAutoPay || opts.payNow)) {
    if (shipment.price > payMax) {
      if (opts.payNow) return { shipment, skipped: `etiqueta de R$ ${shipment.price} acima do limite confirmado (R$ ${payMax})` };
      if (!shipment.note) {
        shipment.note = `Etiqueta de R$ ${shipment.price} acima do limite automático (R$ ${env.sfAutoPayMax}): pagar no painel`;
        await redis("SET", shipmentKey(reference), JSON.stringify(shipment), "EX", ORDER_TTL);
        console.warn(reference, shipment.note);
      }
    } else {
      const payLock = await redis<string | null>("SET", `${lockKey(reference)}:pagar`, "1", "NX", "EX", LOCK_TTL);
      if (payLock !== "OK") throw new Error(`Pagamento da etiqueta de ${reference} em andamento`);
      try {
        const res = (await superfrete("/api/v0/checkout", { orders: [shipment.sfOrderId] })) as {
          success?: boolean;
          purchase?: { status?: string; orders?: { id: string; tracking?: string }[] };
        };
        if (!res?.success) throw new Error(`SuperFrete não confirmou o pagamento: ${JSON.stringify(res)}`);
        const paid = res.purchase?.orders?.find((o) => o.id === shipment!.sfOrderId);
        shipment = { ...shipment, status: "released", tracking: paid?.tracking ?? null, paidAt: new Date().toISOString() };
        await redis("SET", shipmentKey(reference), JSON.stringify(shipment), "EX", ORDER_TTL);
        console.log("Etiqueta paga", reference, shipment.sfOrderId, shipment.tracking);
      } finally {
        await redis("DEL", `${lockKey(reference)}:pagar`).catch(() => {});
      }
    }
  }
  return { shipment: shipment ?? undefined };
}

/** Pagamento confirmado: etiqueta (idempotente) + e-mails (idempotentes). Lança se valer o MP tentar de novo. */
async function afterPaid(reference: string, paidAmount?: number) {
  // Defesa em profundidade: pagamento menor que o total gravado não libera etiqueta nem e-mail
  if (paidAmount !== undefined && dbReady()) {
    const raw = await redis<string | null>("GET", orderKey(reference));
    const total = raw ? (JSON.parse(raw) as StoredOrder).total : undefined;
    if (total !== undefined && !(paidAmount + 0.01 >= total)) {
      console.warn("Valor pago menor que o total do pedido: conferir manualmente", reference, paidAmount, total);
      return { shipment: null, skipped: "valor pago diverge do pedido", emails: {} };
    }
  }
  const result = await ensureShipment(reference);
  if (result.skipped) console.warn("Envio não criado automaticamente", reference, "-", result.skipped);
  let emails: Record<string, string> = {};
  if (dbReady()) {
    const raw = await redis<string | null>("GET", orderKey(reference));
    if (raw) {
      const order = JSON.parse(raw) as StoredOrder;
      emails.confirmado = await sendOrderEmail("confirmado", order);
      if (result.shipment?.tracking) emails.enviado = await sendOrderEmail("enviado", order, result.shipment.tracking);
    } else emails = { confirmado: "pedido não encontrado" };
  }
  return { shipment: result.shipment?.sfOrderId ?? null, skipped: result.skipped ?? null, emails };
}

export async function POST(req: Request) {
  const url = new URL(req.url);
  const body = (await req.json().catch(() => ({}))) as { type?: string; topic?: string; action?: string; data?: { id?: string } };
  const type = body.type ?? url.searchParams.get("type") ?? url.searchParams.get("topic");
  const id = url.searchParams.get("data.id") ?? body.data?.id ?? url.searchParams.get("id");
  if ((type !== "order" && type !== "payment") || !id) return json({ ok: true });
  if (!validSignature(req, String(id))) return json({ error: "assinatura inválida" }, 401);

  try {
    let paid: boolean, reference: string, paidAmount: number | undefined;
    if (type === "payment") {
      // Pagamento transparente (Payment Brick → /v1/payments): o estado real vem de GET /v1/payments/{id}
      if (!/^\d{1,20}$/.test(String(id))) return json({ ok: true });
      const p = await mercadoPago(`/v1/payments/${id}`);
      paid = p.status === "approved";
      reference = String(p.external_reference ?? "");
      paidAmount = Number(p.transaction_amount);
      await recordPayment(reference, paymentFromMp(p));
      console.log("Payment", p.id, reference, p.status, p.status_detail, paid ? "PAGO" : "");
    } else {
      const order = await mercadoPago(`/v1/orders/${encodeURIComponent(String(id))}`);
      paid = order.status === "processed" && order.status_detail === "accredited";
      reference = String(order.external_reference ?? "");
      await recordPayment(reference, paymentFromMpOrder(order));
      console.log("Order", order.id, reference, order.status, order.status_detail, paid ? "PAGO" : "");
    }
    if (!paid || !reference) return json({ ok: true, paid });
    return json({ ok: true, paid, ...(await afterPaid(reference, paidAmount)) });
  } catch (e) {
    console.error(e);
    // 500 faz o Mercado Pago tentar de novo mais tarde; as travas no Redis impedem envio e e-mail duplicados
    return json({ error: "falha ao processar" }, 500);
  }
}

// O Mercado Pago às vezes testa a URL com GET
export function GET() {
  return json({ ok: true });
}

const SF_STATUS = new Set(["pending", "released", "posted", "delivered", "canceled", "cancelled"]);

/**
 * Busca na SuperFrete o estado real do envio (o dono pode pagar/postar direto no site deles) e atualiza o pedido.
 * Devolve o estado novo, ou null se o pedido não tem envio.
 */
export async function syncShipment(reference: string): Promise<StoredShipment | null> {
  const raw = await redis<string | null>("GET", shipmentKey(reference));
  if (!raw) return null;
  const s = JSON.parse(raw) as StoredShipment & { postedAt?: string; deliveredAt?: string };
  if (!s.sfOrderId) return s;
  const info = (await superfrete(`/api/v0/order/info/${encodeURIComponent(s.sfOrderId)}`)) as { status?: string; tracking?: string; posted_at?: string; generated_at?: string; delivered_at?: string; print?: { url?: string } };
  const st = String(info?.status ?? "").toLowerCase();
  if (!SF_STATUS.has(st)) return s;
  const next = {
    ...s,
    status: st === "cancelled" ? "canceled" : st,
    tracking: info.tracking || s.tracking || null,
    ...(info.generated_at && !s.paidAt ? { paidAt: info.generated_at } : {}),
    ...(info.posted_at ? { postedAt: info.posted_at } : {}),
    ...(info.delivered_at ? { deliveredAt: info.delivered_at } : {}),
    ...(info.print?.url && info.print.url.startsWith("https://etiqueta.superfrete.com/") ? { printUrl: info.print.url } : {}),
  };
  if (next.status !== s.status || next.tracking !== s.tracking || (next as { printUrl?: string }).printUrl !== (s as { printUrl?: string }).printUrl) {
    await redis("SET", shipmentKey(reference), JSON.stringify(next), "EX", ORDER_TTL);
    console.log("Envio sincronizado", reference, s.status, "→", next.status);
  }
  return next;
}

/** Sincroniza todos os envios ainda em andamento (não entregues nem cancelados). */
export async function syncOpenShipments(): Promise<{ checked: number; changed: number }> {
  let cursor = "0", checked = 0, changed = 0, rounds = 0;
  do {
    const [next, keys] = await redis<[string, string[]]>("SCAN", cursor, "MATCH", "brk:envio:*", "COUNT", 200);
    cursor = String(next);
    for (const k of keys) {
      const cur = JSON.parse((await redis<string | null>("GET", k)) ?? "null") as StoredShipment | null;
      if (!cur || ["delivered", "canceled"].includes(cur.status)) continue;
      checked++;
      try {
        const n = await syncShipment(k.slice("brk:envio:".length));
        if (n && (n.status !== cur.status || n.tracking !== cur.tracking)) changed++;
      } catch (err) {
        console.error("Sincronizar envio", k, String((err as Error)?.message ?? err).slice(0, 120));
      }
    }
  } while (cursor !== "0" && ++rounds < 50);
  return { checked, changed };
}
