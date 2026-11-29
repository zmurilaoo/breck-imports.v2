// Produtos e ajustes feitos pelo dono no painel da Ciey (assistente → botão Confirmar).
// O build da VPS reescreve SÓ o JSON entre as marcas abaixo e as fotos em public/images/painel/. Não edite à mão entre as marcas.
import type { Product, ProductSize } from "../types";

export const painel: Product[] =
// <painel:produtos>
[]
// </painel:produtos>
;

/** Ajustes do dono em qualquer produto do site (inclusive os do catálogo antigo). removed = some do site. */
export type PainelAjuste = Partial<Pick<Product, "name" | "price" | "pix" | "images" | "installment12">> & { sizes?: ProductSize[]; removed?: boolean };

export const painelAjustes: Record<string, PainelAjuste> =
// <painel:ajustes>
{}
// </painel:ajustes>
;

/** Aplica os ajustes do dono: some com o removido e troca só os campos ajustados. */
export function aplicarAjustes(list: Product[]): Product[] {
  return list.filter((p) => !painelAjustes[p.slug]?.removed).map((p) => {
    const a = painelAjustes[p.slug];
    if (!a) return p;
    const { removed: _r, ...campos } = a;
    void _r;
    return { ...p, ...campos };
  });
}
