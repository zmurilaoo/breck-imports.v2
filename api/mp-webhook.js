import { createHmac, timingSafeEqual } from "node:crypto";
new Intl.NumberFormat("pt-BR", {
	style: "currency",
	currency: "BRL"
});
//#endregion
//#region src/data/chuteiras.ts
const chuteiras = [
	{
		"slug": "puma-future-neymar-laranja-campo",
		"name": "Chuteira Campo Puma Future Ultimate Neymar Laranja/Roxo",
		"price": 299,
		"pix": 295,
		"comparePrice": null,
		"label": null,
		"images": ["/images/chuteiras/puma-future-neymar-laranja-campo/1.webp"],
		"sizes": [
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			},
			{
				"size": "44",
				"available": true
			}
		],
		"categories": [
			"chuteira-campo",
			"chuteiras",
			"puma"
		],
		"isNew": true,
		"installment12": 32.36
	},
	{
		"slug": "nike-tiempo-legend-r10-branca-dourada-campo",
		"name": "Chuteira Campo Nike Tiempo Legend R10 Ronaldinho Branca/Dourada",
		"price": 299,
		"pix": 295,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/chuteiras/nike-tiempo-legend-r10-branca-dourada-campo/v2-1.webp",
			"/images/chuteiras/nike-tiempo-legend-r10-branca-dourada-campo/v2-2.webp",
			"/images/chuteiras/nike-tiempo-legend-r10-branca-dourada-campo/v2-3.webp",
			"/images/chuteiras/nike-tiempo-legend-r10-branca-dourada-campo/v2-4.webp"
		],
		"sizes": [
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			},
			{
				"size": "44",
				"available": true
			}
		],
		"categories": [
			"chuteira-campo",
			"chuteiras",
			"nike"
		],
		"isNew": true,
		"installment12": 32.36
	},
	{
		"slug": "adidas-f50-messi-argentina-branca-campo",
		"name": "Chuteira Campo Adidas F50 Messi Argentina Branca/Azul",
		"price": 299,
		"pix": 295,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/chuteiras/adidas-f50-messi-argentina-branca-campo/1.webp",
			"/images/chuteiras/adidas-f50-messi-argentina-branca-campo/2.webp",
			"/images/chuteiras/adidas-f50-messi-argentina-branca-campo/3.webp",
			"/images/chuteiras/adidas-f50-messi-argentina-branca-campo/4.webp",
			"/images/chuteiras/adidas-f50-messi-argentina-branca-campo/5.webp",
			"/images/chuteiras/adidas-f50-messi-argentina-branca-campo/6.webp"
		],
		"sizes": [
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			},
			{
				"size": "44",
				"available": true
			}
		],
		"categories": [
			"chuteira-campo",
			"chuteiras",
			"adidas"
		],
		"isNew": true,
		"installment12": 32.36
	},
	{
		"slug": "nike-phantom-gx-galaxy-preta-roxa-society",
		"name": "Chuteira Society Nike Phantom GX Galaxy Preta/Roxa",
		"price": 299,
		"pix": 295,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/chuteiras/nike-phantom-gx-galaxy-preta-roxa-society/1.webp",
			"/images/chuteiras/nike-phantom-gx-galaxy-preta-roxa-society/2.webp",
			"/images/chuteiras/nike-phantom-gx-galaxy-preta-roxa-society/3.webp",
			"/images/chuteiras/nike-phantom-gx-galaxy-preta-roxa-society/4.webp"
		],
		"sizes": [
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": [
			"chuteira-society",
			"chuteiras",
			"nike"
		],
		"isNew": true,
		"installment12": 32.36
	},
	{
		"slug": "puma-future-ultimate-branca-dourada-campo",
		"name": "Chuteira Campo Puma Future Ultimate Branca/Dourada",
		"price": 299,
		"pix": 295,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/chuteiras/puma-future-ultimate-branca-dourada-campo/1.webp",
			"/images/chuteiras/puma-future-ultimate-branca-dourada-campo/2.webp",
			"/images/chuteiras/puma-future-ultimate-branca-dourada-campo/3.webp",
			"/images/chuteiras/puma-future-ultimate-branca-dourada-campo/4.webp"
		],
		"sizes": [
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": [
			"chuteira-campo",
			"chuteiras",
			"puma"
		],
		"isNew": true,
		"installment12": 32.36
	},
	{
		"slug": "nike-phantom-6-elite-safari-verde-campo",
		"name": "Chuteira Campo Nike Phantom 6 Elite FG Safari Verde",
		"price": 299,
		"pix": 295,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/chuteiras/nike-phantom-6-elite-safari-verde-campo/1.webp",
			"/images/chuteiras/nike-phantom-6-elite-safari-verde-campo/2.webp",
			"/images/chuteiras/nike-phantom-6-elite-safari-verde-campo/3.webp",
			"/images/chuteiras/nike-phantom-6-elite-safari-verde-campo/4.webp",
			"/images/chuteiras/nike-phantom-6-elite-safari-verde-campo/5.webp"
		],
		"sizes": [
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			},
			{
				"size": "44",
				"available": true
			}
		],
		"categories": [
			"chuteira-campo",
			"chuteiras",
			"nike"
		],
		"isNew": true,
		"installment12": 32.36
	},
	{
		"slug": "f50-elite-campo-rx-1qkag",
		"name": "Chuteira Campo Adidas F50 Elite FG Lamine Yamal Rosa/Roxo",
		"price": 299,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/chuteiras/f50-elite-campo-rx-1qkag/1.webp",
			"/images/chuteiras/f50-elite-campo-rx-1qkag/2.webp",
			"/images/chuteiras/f50-elite-campo-rx-1qkag/3.webp",
			"/images/chuteiras/f50-elite-campo-rx-1qkag/4.webp",
			"/images/chuteiras/f50-elite-campo-rx-1qkag/5.webp"
		],
		"sizes": [
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			},
			{
				"size": "44",
				"available": true
			}
		],
		"categories": [
			"chuteira-campo",
			"chuteiras",
			"adidas"
		],
		"isNew": true,
		"installment12": 32.36,
		"pix": 295
	},
	{
		"slug": "ad-f50-vd-society-8c1lk",
		"name": "Chuteira Society Adidas F50 Pro Born for Goals Amarelo/Branco",
		"price": 299,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/chuteiras/ad-f50-vd-society-8c1lk/1.webp",
			"/images/chuteiras/ad-f50-vd-society-8c1lk/2.webp",
			"/images/chuteiras/ad-f50-vd-society-8c1lk/3.webp",
			"/images/chuteiras/ad-f50-vd-society-8c1lk/4.webp"
		],
		"sizes": [
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			},
			{
				"size": "44",
				"available": true
			}
		],
		"categories": [
			"chuteira-society",
			"chuteiras",
			"adidas"
		],
		"isNew": true,
		"installment12": 32.36,
		"pix": 295
	},
	{
		"slug": "ad-f50-elite-pt-campo-1bu1j",
		"name": "Chuteira Campo Adidas F50 Elite FG Electric Stealth Preto/Amarelo",
		"price": 299,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/chuteiras/ad-f50-elite-pt-campo-1bu1j/1.webp",
			"/images/chuteiras/ad-f50-elite-pt-campo-1bu1j/2.webp",
			"/images/chuteiras/ad-f50-elite-pt-campo-1bu1j/3.webp",
			"/images/chuteiras/ad-f50-elite-pt-campo-1bu1j/4.webp"
		],
		"sizes": [
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			},
			{
				"size": "44",
				"available": true
			}
		],
		"categories": [
			"chuteira-campo",
			"chuteiras",
			"adidas"
		],
		"isNew": true,
		"installment12": 32.36,
		"pix": 295
	},
	{
		"slug": "chuteira-joma-futsal-top-flex-1gr8s",
		"name": "Chuteira Futsal Air Zoom Mercurial Superfly 9 Elite Azul/Branco",
		"price": 299,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/chuteiras/chuteira-joma-futsal-top-flex-1gr8s/1.webp",
			"/images/chuteiras/chuteira-joma-futsal-top-flex-1gr8s/2.webp",
			"/images/chuteiras/chuteira-joma-futsal-top-flex-1gr8s/3.webp",
			"/images/chuteiras/chuteira-joma-futsal-top-flex-1gr8s/4.webp"
		],
		"sizes": [
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			},
			{
				"size": "44",
				"available": true
			}
		],
		"categories": [
			"chuteira-futsal",
			"chuteiras",
			"nike",
			"mercurial"
		],
		"isNew": true,
		"installment12": 32.36,
		"pix": 295
	},
	{
		"slug": "slaaaaaaaaaaaaaaaaa-zwwn7",
		"name": "Chuteira Campo Air Zoom Mercurial Vapor 16 Elite FG Verde/Preto",
		"price": 299,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/chuteiras/slaaaaaaaaaaaaaaaaa-zwwn7/1.webp",
			"/images/chuteiras/slaaaaaaaaaaaaaaaaa-zwwn7/2.webp",
			"/images/chuteiras/slaaaaaaaaaaaaaaaaa-zwwn7/3.webp",
			"/images/chuteiras/slaaaaaaaaaaaaaaaaa-zwwn7/4.webp"
		],
		"sizes": [
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			},
			{
				"size": "44",
				"available": true
			}
		],
		"categories": [
			"chuteira-campo",
			"chuteiras",
			"nike",
			"mercurial"
		],
		"isNew": true,
		"installment12": 32.36,
		"pix": 295
	},
	{
		"slug": "phantom-gx-6-elite-1ji1c",
		"name": "Chuteira Society Phantom ReactX 6 Elite Verde/Preto",
		"price": 299,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/chuteiras/phantom-gx-6-elite-1ji1c/1.webp",
			"/images/chuteiras/phantom-gx-6-elite-1ji1c/2.webp",
			"/images/chuteiras/phantom-gx-6-elite-1ji1c/3.webp",
			"/images/chuteiras/phantom-gx-6-elite-1ji1c/4.webp"
		],
		"sizes": [
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			},
			{
				"size": "44",
				"available": true
			}
		],
		"categories": [
			"chuteira-society",
			"chuteiras",
			"nike"
		],
		"isNew": true,
		"installment12": 32.36,
		"pix": 295
	},
	{
		"slug": "ad-f50-elite-vd-campo-nh2i9",
		"name": "Chuteira Campo Adidas F50 Elite LL FG Born for Goals Amarelo/Laranja",
		"price": 299,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/chuteiras/ad-f50-elite-vd-campo-nh2i9/1.webp",
			"/images/chuteiras/ad-f50-elite-vd-campo-nh2i9/2.webp",
			"/images/chuteiras/ad-f50-elite-vd-campo-nh2i9/3.webp",
			"/images/chuteiras/ad-f50-elite-vd-campo-nh2i9/4.webp"
		],
		"sizes": [
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			},
			{
				"size": "44",
				"available": true
			}
		],
		"categories": [
			"chuteira-campo",
			"chuteiras",
			"adidas"
		],
		"isNew": true,
		"installment12": 32.36,
		"pix": 295
	},
	{
		"slug": "ad-f50-elite-lr-5otm0",
		"name": "Chuteira Society Adidas F50 Pro Coral Blaze Laranja",
		"price": 299,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/chuteiras/ad-f50-elite-lr-5otm0/1.webp",
			"/images/chuteiras/ad-f50-elite-lr-5otm0/2.webp",
			"/images/chuteiras/ad-f50-elite-lr-5otm0/3.webp",
			"/images/chuteiras/ad-f50-elite-lr-5otm0/4.webp"
		],
		"sizes": [
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			},
			{
				"size": "44",
				"available": true
			}
		],
		"categories": [
			"chuteira-society",
			"chuteiras",
			"adidas"
		],
		"isNew": true,
		"installment12": 32.36,
		"pix": 295
	},
	{
		"slug": "sla-7awob",
		"name": "Chuteira Society Air Zoom Mercurial Superfly 9 Elite Cinza/Preto",
		"price": 299,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/chuteiras/sla-7awob/1.webp",
			"/images/chuteiras/sla-7awob/2.webp",
			"/images/chuteiras/sla-7awob/3.webp",
			"/images/chuteiras/sla-7awob/4.webp"
		],
		"sizes": [
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			},
			{
				"size": "44",
				"available": true
			}
		],
		"categories": [
			"chuteira-society",
			"chuteiras",
			"nike",
			"mercurial"
		],
		"isNew": true,
		"installment12": 32.36,
		"pix": 295
	},
	{
		"slug": "chuteira-jfrhk",
		"name": "Chuteira Campo Air Zoom Superfly 10 Elite SG-PRO Mbappe Amarelo/Laranja",
		"price": 299,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/chuteiras/chuteira-jfrhk/1.webp",
			"/images/chuteiras/chuteira-jfrhk/2.webp",
			"/images/chuteiras/chuteira-jfrhk/3.webp",
			"/images/chuteiras/chuteira-jfrhk/4.webp"
		],
		"sizes": [
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			},
			{
				"size": "44",
				"available": true
			}
		],
		"categories": [
			"chuteira-campo",
			"chuteiras",
			"nike",
			"mercurial"
		],
		"isNew": true,
		"installment12": 32.36,
		"pix": 295
	},
	{
		"slug": "phantom-6-elite-pto-vde-1xm6c",
		"name": "Chuteira Campo Phantom 6 Elite Low SG-PRO Verde/Preto",
		"price": 299,
		"comparePrice": null,
		"label": null,
		"images": ["/images/chuteiras/phantom-6-elite-pto-vde-1xm6c/1.webp", "/images/chuteiras/phantom-6-elite-pto-vde-1xm6c/2.webp"],
		"sizes": [
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			},
			{
				"size": "44",
				"available": true
			}
		],
		"categories": [
			"chuteira-campo",
			"chuteiras",
			"nike"
		],
		"isNew": true,
		"installment12": 32.36,
		"pix": 295
	},
	{
		"slug": "mercurial-vapor-1ra6u",
		"name": "Chuteira Campo Mercurial Vapor 17 Elite FG Azul/Branco",
		"price": 299,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/chuteiras/mercurial-vapor-1ra6u/1.webp",
			"/images/chuteiras/mercurial-vapor-1ra6u/2.webp",
			"/images/chuteiras/mercurial-vapor-1ra6u/3.webp",
			"/images/chuteiras/mercurial-vapor-1ra6u/4.webp"
		],
		"sizes": [
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			},
			{
				"size": "44",
				"available": true
			}
		],
		"categories": [
			"chuteira-campo",
			"chuteiras",
			"nike",
			"mercurial"
		],
		"isNew": true,
		"installment12": 32.36,
		"pix": 295
	},
	{
		"slug": "phantom-gx-6-elite-rose-xgmb3",
		"name": "Chuteira Campo Phantom 6 Elite Low FG Azul/Laranja",
		"price": 299,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/chuteiras/phantom-gx-6-elite-rose-xgmb3/1.webp",
			"/images/chuteiras/phantom-gx-6-elite-rose-xgmb3/2.webp",
			"/images/chuteiras/phantom-gx-6-elite-rose-xgmb3/3.webp",
			"/images/chuteiras/phantom-gx-6-elite-rose-xgmb3/4.webp"
		],
		"sizes": [
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			},
			{
				"size": "44",
				"available": true
			}
		],
		"categories": [
			"chuteira-campo",
			"chuteiras",
			"nike"
		],
		"isNew": true,
		"installment12": 32.36,
		"pix": 295
	},
	{
		"slug": "ad-f50-elite-pt-39fs3",
		"name": "Chuteira Campo Adidas F50 Elite FG Electric Stealth Preto/Amarelo",
		"price": 299,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/chuteiras/ad-f50-elite-pt-39fs3/1.webp",
			"/images/chuteiras/ad-f50-elite-pt-39fs3/2.webp",
			"/images/chuteiras/ad-f50-elite-pt-39fs3/3.webp",
			"/images/chuteiras/ad-f50-elite-pt-39fs3/4.webp"
		],
		"sizes": [
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			},
			{
				"size": "44",
				"available": true
			}
		],
		"categories": [
			"chuteira-campo",
			"chuteiras",
			"adidas"
		],
		"isNew": true,
		"installment12": 32.36,
		"pix": 295
	},
	{
		"slug": "sla-n7sli",
		"name": "Chuteira Society Air Zoom Mercurial Superfly 9 Elite Rising Gem Cinza/Preto",
		"price": 299,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/chuteiras/sla-n7sli/1.webp",
			"/images/chuteiras/sla-n7sli/2.webp",
			"/images/chuteiras/sla-n7sli/3.webp",
			"/images/chuteiras/sla-n7sli/4.webp"
		],
		"sizes": [
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			},
			{
				"size": "44",
				"available": true
			}
		],
		"categories": [
			"chuteira-society",
			"chuteiras",
			"nike",
			"mercurial"
		],
		"isNew": true,
		"installment12": 32.36,
		"pix": 295
	},
	{
		"slug": "chuteira-futsal-cu3iw",
		"name": "Chuteira Futsal Air Zoom Mercurial Vapor 15 Elite FG United Pack Laranja",
		"price": 299,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/chuteiras/chuteira-futsal-cu3iw/1.webp",
			"/images/chuteiras/chuteira-futsal-cu3iw/2.webp",
			"/images/chuteiras/chuteira-futsal-cu3iw/3.webp",
			"/images/chuteiras/chuteira-futsal-cu3iw/4.webp"
		],
		"sizes": [
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			},
			{
				"size": "44",
				"available": true
			}
		],
		"categories": [
			"chuteira-futsal",
			"chuteiras",
			"nike",
			"mercurial"
		],
		"isNew": true,
		"installment12": 32.36,
		"pix": 295
	},
	{
		"slug": "phantom-gx-elite-1nhzd",
		"name": "Chuteira Campo Phantom 6 Elite Low AG United 02 Azul/Branco",
		"price": 299,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/chuteiras/phantom-gx-elite-1nhzd/1.webp",
			"/images/chuteiras/phantom-gx-elite-1nhzd/2.webp",
			"/images/chuteiras/phantom-gx-elite-1nhzd/3.webp",
			"/images/chuteiras/phantom-gx-elite-1nhzd/4.webp",
			"/images/chuteiras/phantom-gx-elite-1nhzd/5.webp"
		],
		"sizes": [
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			},
			{
				"size": "44",
				"available": true
			}
		],
		"categories": [
			"chuteira-campo",
			"chuteiras",
			"nike"
		],
		"isNew": true,
		"installment12": 32.36,
		"pix": 295
	},
	{
		"slug": "sla-1to2o",
		"name": "Chuteira Campo Air Zoom Mercurial Vapor 16 Elite FG Verde/Dourado",
		"price": 299,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/chuteiras/sla-1to2o/1.webp",
			"/images/chuteiras/sla-1to2o/2.webp",
			"/images/chuteiras/sla-1to2o/3.webp",
			"/images/chuteiras/sla-1to2o/4.webp"
		],
		"sizes": [
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			},
			{
				"size": "44",
				"available": true
			}
		],
		"categories": [
			"chuteira-campo",
			"chuteiras",
			"nike",
			"mercurial"
		],
		"isNew": true,
		"installment12": 32.36,
		"pix": 295
	},
	{
		"slug": "chuteira-campo-ovre8",
		"name": "Chuteira Campo Puma Future Ultimate MG Supercharge Azul/Laranja",
		"price": 299,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/chuteiras/chuteira-campo-ovre8/1.webp",
			"/images/chuteiras/chuteira-campo-ovre8/2.webp",
			"/images/chuteiras/chuteira-campo-ovre8/3.webp",
			"/images/chuteiras/chuteira-campo-ovre8/4.webp"
		],
		"sizes": [
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			},
			{
				"size": "44",
				"available": true
			}
		],
		"categories": [
			"chuteira-campo",
			"chuteiras",
			"puma"
		],
		"isNew": true,
		"installment12": 32.36,
		"pix": 295
	},
	{
		"slug": "phantom-gx-elite-3win0",
		"name": "Chuteira Campo Phantom 6 Elite Low AG EA SPORTS Preto",
		"price": 299,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/chuteiras/phantom-gx-elite-3win0/1.webp",
			"/images/chuteiras/phantom-gx-elite-3win0/2.webp",
			"/images/chuteiras/phantom-gx-elite-3win0/3.webp",
			"/images/chuteiras/phantom-gx-elite-3win0/4.webp"
		],
		"sizes": [
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			},
			{
				"size": "44",
				"available": true
			}
		],
		"categories": [
			"chuteira-campo",
			"chuteiras",
			"nike"
		],
		"isNew": true,
		"installment12": 32.36,
		"pix": 295
	},
	{
		"slug": "sla-verxg",
		"name": "Chuteira Society Air Zoom Mercurial Superfly 9 Elite TN Laranja/Preto",
		"price": 299,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/chuteiras/sla-verxg/1.webp",
			"/images/chuteiras/sla-verxg/2.webp",
			"/images/chuteiras/sla-verxg/3.webp",
			"/images/chuteiras/sla-verxg/4.webp"
		],
		"sizes": [
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			},
			{
				"size": "44",
				"available": true
			}
		],
		"categories": [
			"chuteira-society",
			"chuteiras",
			"nike",
			"mercurial"
		],
		"isNew": true,
		"installment12": 32.36,
		"pix": 295
	},
	{
		"slug": "sla-1r5tl",
		"name": "Chuteira Futsal Air Zoom Mercurial Vapor 15 Elite Lucent Amarelo'",
		"price": 299,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/chuteiras/sla-1r5tl/1.webp",
			"/images/chuteiras/sla-1r5tl/2.webp",
			"/images/chuteiras/sla-1r5tl/3.webp",
			"/images/chuteiras/sla-1r5tl/4.webp"
		],
		"sizes": [
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			},
			{
				"size": "44",
				"available": true
			}
		],
		"categories": [
			"chuteira-futsal",
			"chuteiras",
			"nike",
			"mercurial"
		],
		"isNew": true,
		"installment12": 32.36,
		"pix": 295
	},
	{
		"slug": "airzoom-superfly-elite-azul-2louw",
		"name": "Chuteira Campo Air Zoom Superfly Elite Azul",
		"price": 299,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/chuteiras/airzoom-superfly-elite-azul-2louw/1.webp",
			"/images/chuteiras/airzoom-superfly-elite-azul-2louw/2.webp",
			"/images/chuteiras/airzoom-superfly-elite-azul-2louw/3.webp",
			"/images/chuteiras/airzoom-superfly-elite-azul-2louw/4.webp",
			"/images/chuteiras/airzoom-superfly-elite-azul-2louw/5.webp"
		],
		"sizes": [
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			},
			{
				"size": "44",
				"available": true
			}
		],
		"categories": [
			"chuteira-campo",
			"chuteiras",
			"nike",
			"mercurial"
		],
		"isNew": true,
		"installment12": 32.36,
		"pix": 295
	},
	{
		"slug": "airzoom-mercurial-vapor-elite-preta-laranja-ade3x",
		"name": "Chuteira Campo Air Zoom Mercurial Vapor Elite Preta Laranja",
		"price": 299,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/chuteiras/airzoom-mercurial-vapor-elite-preta-laranja-ade3x/1.webp",
			"/images/chuteiras/airzoom-mercurial-vapor-elite-preta-laranja-ade3x/2.webp",
			"/images/chuteiras/airzoom-mercurial-vapor-elite-preta-laranja-ade3x/3.webp",
			"/images/chuteiras/airzoom-mercurial-vapor-elite-preta-laranja-ade3x/4.webp",
			"/images/chuteiras/airzoom-mercurial-vapor-elite-preta-laranja-ade3x/5.webp"
		],
		"sizes": [
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			},
			{
				"size": "44",
				"available": true
			}
		],
		"categories": [
			"chuteira-campo",
			"chuteiras",
			"nike",
			"mercurial"
		],
		"isNew": true,
		"installment12": 32.36,
		"pix": 295
	},
	{
		"slug": "airzoom-superfly-elite-campo-verde-qgc1e",
		"name": "Chuteira Campo Air Zoom Superfly Elite Campo Verde",
		"price": 299,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/chuteiras/airzoom-superfly-elite-campo-verde-qgc1e/1.webp",
			"/images/chuteiras/airzoom-superfly-elite-campo-verde-qgc1e/2.webp",
			"/images/chuteiras/airzoom-superfly-elite-campo-verde-qgc1e/3.webp",
			"/images/chuteiras/airzoom-superfly-elite-campo-verde-qgc1e/4.webp",
			"/images/chuteiras/airzoom-superfly-elite-campo-verde-qgc1e/5.webp"
		],
		"sizes": [
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			},
			{
				"size": "44",
				"available": true
			}
		],
		"categories": [
			"chuteira-campo",
			"chuteiras",
			"nike",
			"mercurial"
		],
		"isNew": true,
		"installment12": 32.36,
		"pix": 295
	},
	{
		"slug": "airzoom-mercurial-vapor-elite-branco-xa4ya",
		"name": "Chuteira Campo Air Zoom Mercurial Vapor Elite Branco",
		"price": 299,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/chuteiras/airzoom-mercurial-vapor-elite-branco-xa4ya/1.webp",
			"/images/chuteiras/airzoom-mercurial-vapor-elite-branco-xa4ya/2.webp",
			"/images/chuteiras/airzoom-mercurial-vapor-elite-branco-xa4ya/3.webp",
			"/images/chuteiras/airzoom-mercurial-vapor-elite-branco-xa4ya/4.webp",
			"/images/chuteiras/airzoom-mercurial-vapor-elite-branco-xa4ya/5.webp"
		],
		"sizes": [
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			},
			{
				"size": "44",
				"available": true
			}
		],
		"categories": [
			"chuteira-campo",
			"chuteiras",
			"nike",
			"mercurial"
		],
		"isNew": true,
		"installment12": 32.36,
		"pix": 295
	},
	{
		"slug": "airzoom-mercurial-vapor-17-elite-preto-amarelo-1389z",
		"name": "Chuteira Campo Air Zoom Mercurial Vapor 17 Elite Preto Amarelo",
		"price": 299,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/chuteiras/airzoom-mercurial-vapor-17-elite-preto-amarelo-1389z/1.webp",
			"/images/chuteiras/airzoom-mercurial-vapor-17-elite-preto-amarelo-1389z/2.webp",
			"/images/chuteiras/airzoom-mercurial-vapor-17-elite-preto-amarelo-1389z/3.webp",
			"/images/chuteiras/airzoom-mercurial-vapor-17-elite-preto-amarelo-1389z/4.webp",
			"/images/chuteiras/airzoom-mercurial-vapor-17-elite-preto-amarelo-1389z/5.webp"
		],
		"sizes": [
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			},
			{
				"size": "44",
				"available": true
			}
		],
		"categories": [
			"chuteira-campo",
			"chuteiras",
			"nike",
			"mercurial"
		],
		"isNew": true,
		"installment12": 32.36,
		"pix": 295
	},
	{
		"slug": "airzoom-mercurial-vapor-17-elite-verde-1h6gg",
		"name": "Chuteira Campo Air Zoom Mercurial Vapor 17 Elite Verde",
		"price": 299,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/chuteiras/airzoom-mercurial-vapor-17-elite-verde-1h6gg/1.webp",
			"/images/chuteiras/airzoom-mercurial-vapor-17-elite-verde-1h6gg/2.webp",
			"/images/chuteiras/airzoom-mercurial-vapor-17-elite-verde-1h6gg/3.webp",
			"/images/chuteiras/airzoom-mercurial-vapor-17-elite-verde-1h6gg/4.webp",
			"/images/chuteiras/airzoom-mercurial-vapor-17-elite-verde-1h6gg/5.webp"
		],
		"sizes": [
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			},
			{
				"size": "44",
				"available": true
			}
		],
		"categories": [
			"chuteira-campo",
			"chuteiras",
			"nike",
			"mercurial"
		],
		"isNew": true,
		"installment12": 32.36,
		"pix": 295
	},
	{
		"slug": "airzoom-superfly-hbwel",
		"name": "Chuteira Campo Air Zoom Superfly",
		"price": 299,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/chuteiras/airzoom-superfly-hbwel/1.webp",
			"/images/chuteiras/airzoom-superfly-hbwel/2.webp",
			"/images/chuteiras/airzoom-superfly-hbwel/3.webp",
			"/images/chuteiras/airzoom-superfly-hbwel/4.webp",
			"/images/chuteiras/airzoom-superfly-hbwel/5.webp"
		],
		"sizes": [
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			},
			{
				"size": "44",
				"available": true
			}
		],
		"categories": [
			"chuteira-campo",
			"chuteiras",
			"nike",
			"mercurial"
		],
		"isNew": true,
		"installment12": 32.36,
		"pix": 295
	},
	{
		"slug": "pm-chuteira-future-elite-preto-verde-1rx0c",
		"name": "Chuteira Campo Puma Chuteira Future Elite Preto Verde",
		"price": 299,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/chuteiras/pm-chuteira-future-elite-preto-verde-1rx0c/1.webp",
			"/images/chuteiras/pm-chuteira-future-elite-preto-verde-1rx0c/2.webp",
			"/images/chuteiras/pm-chuteira-future-elite-preto-verde-1rx0c/3.webp",
			"/images/chuteiras/pm-chuteira-future-elite-preto-verde-1rx0c/4.webp",
			"/images/chuteiras/pm-chuteira-future-elite-preto-verde-1rx0c/5.webp"
		],
		"sizes": [
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			},
			{
				"size": "44",
				"available": true
			}
		],
		"categories": [
			"chuteira-campo",
			"chuteiras",
			"puma"
		],
		"isNew": true,
		"installment12": 32.36,
		"pix": 295
	},
	{
		"slug": "pm-campo-future-elite-y5m48",
		"name": "Chuteira Campo Puma Campo Future Elite",
		"price": 299,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/chuteiras/pm-campo-future-elite-y5m48/1.webp",
			"/images/chuteiras/pm-campo-future-elite-y5m48/2.webp",
			"/images/chuteiras/pm-campo-future-elite-y5m48/3.webp",
			"/images/chuteiras/pm-campo-future-elite-y5m48/4.webp"
		],
		"sizes": [
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			},
			{
				"size": "44",
				"available": true
			}
		],
		"categories": [
			"chuteira-campo",
			"chuteiras",
			"puma"
		],
		"isNew": true,
		"installment12": 32.36,
		"pix": 295
	},
	{
		"slug": "pm-future-elite-campo-bifbh",
		"name": "Chuteira Campo Puma Future Elite Campo",
		"price": 299,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/chuteiras/pm-future-elite-campo-bifbh/1.webp",
			"/images/chuteiras/pm-future-elite-campo-bifbh/2.webp",
			"/images/chuteiras/pm-future-elite-campo-bifbh/3.webp",
			"/images/chuteiras/pm-future-elite-campo-bifbh/4.webp",
			"/images/chuteiras/pm-future-elite-campo-bifbh/5.webp"
		],
		"sizes": [
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			},
			{
				"size": "44",
				"available": true
			}
		],
		"categories": [
			"chuteira-campo",
			"chuteiras",
			"puma"
		],
		"isNew": true,
		"installment12": 32.36,
		"pix": 295
	},
	{
		"slug": "pm-trava-mg-verde-v18li",
		"name": "Chuteira Campo Puma Trava MG Verde",
		"price": 299,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/chuteiras/pm-trava-mg-verde-v18li/1.webp",
			"/images/chuteiras/pm-trava-mg-verde-v18li/2.webp",
			"/images/chuteiras/pm-trava-mg-verde-v18li/3.webp",
			"/images/chuteiras/pm-trava-mg-verde-v18li/4.webp",
			"/images/chuteiras/pm-trava-mg-verde-v18li/5.webp"
		],
		"sizes": [
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			},
			{
				"size": "44",
				"available": true
			}
		],
		"categories": [
			"chuteira-campo",
			"chuteiras",
			"puma"
		],
		"isNew": true,
		"installment12": 32.36,
		"pix": 295
	},
	{
		"slug": "pm-trava-mg-rosa-e-branco-1o1uj",
		"name": "Chuteira Campo Puma Trava MG Rosa E Branco",
		"price": 299,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/chuteiras/pm-trava-mg-rosa-e-branco-1o1uj/1.webp",
			"/images/chuteiras/pm-trava-mg-rosa-e-branco-1o1uj/2.webp",
			"/images/chuteiras/pm-trava-mg-rosa-e-branco-1o1uj/3.webp",
			"/images/chuteiras/pm-trava-mg-rosa-e-branco-1o1uj/4.webp"
		],
		"sizes": [
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			},
			{
				"size": "44",
				"available": true
			}
		],
		"categories": [
			"chuteira-campo",
			"chuteiras",
			"puma"
		],
		"isNew": true,
		"installment12": 32.36,
		"pix": 295
	},
	{
		"slug": "air-zoom-mercurial-vapor-17-elite-green-yivja",
		"name": "Chuteira Campo Air Zoom Mercurial Vapor 17 Elite Green",
		"price": 299,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/chuteiras/air-zoom-mercurial-vapor-17-elite-green-yivja/1.webp",
			"/images/chuteiras/air-zoom-mercurial-vapor-17-elite-green-yivja/2.webp",
			"/images/chuteiras/air-zoom-mercurial-vapor-17-elite-green-yivja/3.webp",
			"/images/chuteiras/air-zoom-mercurial-vapor-17-elite-green-yivja/4.webp",
			"/images/chuteiras/air-zoom-mercurial-vapor-17-elite-green-yivja/5.webp"
		],
		"sizes": [
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			},
			{
				"size": "44",
				"available": true
			}
		],
		"categories": [
			"chuteira-campo",
			"chuteiras",
			"nike",
			"mercurial"
		],
		"isNew": true,
		"installment12": 32.36,
		"pix": 295
	},
	{
		"slug": "f50-elite-campo-1eehw",
		"name": "Chuteira Campo F50 Elite Campo",
		"price": 299,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/chuteiras/f50-elite-campo-1eehw/1.webp",
			"/images/chuteiras/f50-elite-campo-1eehw/2.webp",
			"/images/chuteiras/f50-elite-campo-1eehw/3.webp",
			"/images/chuteiras/f50-elite-campo-1eehw/4.webp",
			"/images/chuteiras/f50-elite-campo-1eehw/5.webp"
		],
		"sizes": [
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			},
			{
				"size": "44",
				"available": true
			}
		],
		"categories": [
			"chuteira-campo",
			"chuteiras",
			"adidas"
		],
		"isNew": true,
		"installment12": 32.36,
		"pix": 295
	},
	{
		"slug": "phantom-gx-6-elite-yqa05",
		"name": "Chuteira Campo Phantom GX 6 Elite",
		"price": 299,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/chuteiras/phantom-gx-6-elite-yqa05/1.webp",
			"/images/chuteiras/phantom-gx-6-elite-yqa05/2.webp",
			"/images/chuteiras/phantom-gx-6-elite-yqa05/3.webp",
			"/images/chuteiras/phantom-gx-6-elite-yqa05/4.webp",
			"/images/chuteiras/phantom-gx-6-elite-yqa05/5.webp"
		],
		"sizes": [
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			},
			{
				"size": "44",
				"available": true
			}
		],
		"categories": [
			"chuteira-campo",
			"chuteiras",
			"nike"
		],
		"isNew": true,
		"installment12": 32.36,
		"pix": 295
	},
	{
		"slug": "f50-elite-campo-6qdfo",
		"name": "Chuteira Campo F50 Elite Campo",
		"price": 299,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/chuteiras/f50-elite-campo-6qdfo/1.webp",
			"/images/chuteiras/f50-elite-campo-6qdfo/2.webp",
			"/images/chuteiras/f50-elite-campo-6qdfo/3.webp",
			"/images/chuteiras/f50-elite-campo-6qdfo/4.webp",
			"/images/chuteiras/f50-elite-campo-6qdfo/5.webp",
			"/images/chuteiras/f50-elite-campo-6qdfo/6.webp"
		],
		"sizes": [
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			},
			{
				"size": "44",
				"available": true
			}
		],
		"categories": [
			"chuteira-campo",
			"chuteiras",
			"adidas"
		],
		"isNew": true,
		"installment12": 32.36,
		"pix": 295
	},
	{
		"slug": "f50-elite-society-1abr8",
		"name": "Chuteira Society F50 Elite Society",
		"price": 299,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/chuteiras/f50-elite-society-1abr8/1.webp",
			"/images/chuteiras/f50-elite-society-1abr8/2.webp",
			"/images/chuteiras/f50-elite-society-1abr8/3.webp",
			"/images/chuteiras/f50-elite-society-1abr8/4.webp",
			"/images/chuteiras/f50-elite-society-1abr8/5.webp"
		],
		"sizes": [
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			},
			{
				"size": "44",
				"available": true
			}
		],
		"categories": [
			"chuteira-society",
			"chuteiras",
			"adidas"
		],
		"isNew": true,
		"installment12": 32.36,
		"pix": 295
	},
	{
		"slug": "phantom-gx-6-elite-1193i",
		"name": "Chuteira Society Phantom GX 6 Elite",
		"price": 299,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/chuteiras/phantom-gx-6-elite-1193i/1.webp",
			"/images/chuteiras/phantom-gx-6-elite-1193i/2.webp",
			"/images/chuteiras/phantom-gx-6-elite-1193i/3.webp",
			"/images/chuteiras/phantom-gx-6-elite-1193i/4.webp",
			"/images/chuteiras/phantom-gx-6-elite-1193i/5.webp",
			"/images/chuteiras/phantom-gx-6-elite-1193i/6.webp"
		],
		"sizes": [
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			},
			{
				"size": "44",
				"available": true
			}
		],
		"categories": [
			"chuteira-society",
			"chuteiras",
			"nike"
		],
		"isNew": true,
		"installment12": 32.36,
		"pix": 295
	},
	{
		"slug": "phantom-gx-6-elite-hk2fc",
		"name": "Chuteira Campo Phantom GX 6 Elite",
		"price": 299,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/chuteiras/phantom-gx-6-elite-hk2fc/1.webp",
			"/images/chuteiras/phantom-gx-6-elite-hk2fc/2.webp",
			"/images/chuteiras/phantom-gx-6-elite-hk2fc/3.webp",
			"/images/chuteiras/phantom-gx-6-elite-hk2fc/4.webp",
			"/images/chuteiras/phantom-gx-6-elite-hk2fc/5.webp"
		],
		"sizes": [
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			},
			{
				"size": "44",
				"available": true
			}
		],
		"categories": [
			"chuteira-campo",
			"chuteiras",
			"nike"
		],
		"isNew": true,
		"installment12": 32.36,
		"pix": 295
	},
	{
		"slug": "f50-elite-society-7ghod",
		"name": "Chuteira Society Phantom GX 6 Elite",
		"price": 299,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/chuteiras/f50-elite-society-7ghod/1.webp",
			"/images/chuteiras/f50-elite-society-7ghod/2.webp",
			"/images/chuteiras/f50-elite-society-7ghod/3.webp",
			"/images/chuteiras/f50-elite-society-7ghod/4.webp",
			"/images/chuteiras/f50-elite-society-7ghod/5.webp"
		],
		"sizes": [
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			},
			{
				"size": "44",
				"available": true
			}
		],
		"categories": [
			"chuteira-society",
			"chuteiras",
			"nike"
		],
		"isNew": true,
		"installment12": 32.36,
		"pix": 295
	},
	{
		"slug": "phantom-gx-6-elite-18xas",
		"name": "Chuteira Campo Phantom GX 6 Elite",
		"price": 299,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/chuteiras/phantom-gx-6-elite-18xas/1.webp",
			"/images/chuteiras/phantom-gx-6-elite-18xas/2.webp",
			"/images/chuteiras/phantom-gx-6-elite-18xas/3.webp",
			"/images/chuteiras/phantom-gx-6-elite-18xas/4.webp",
			"/images/chuteiras/phantom-gx-6-elite-18xas/5.webp",
			"/images/chuteiras/phantom-gx-6-elite-18xas/6.webp"
		],
		"sizes": [
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			},
			{
				"size": "44",
				"available": true
			}
		],
		"categories": [
			"chuteira-campo",
			"chuteiras",
			"nike"
		],
		"isNew": true,
		"installment12": 32.36,
		"pix": 295
	},
	{
		"slug": "f50-campo-elite-1ps9h",
		"name": "Chuteira Campo F50 Elite Campo",
		"price": 299,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/chuteiras/f50-campo-elite-1ps9h/1.webp",
			"/images/chuteiras/f50-campo-elite-1ps9h/2.webp",
			"/images/chuteiras/f50-campo-elite-1ps9h/3.webp",
			"/images/chuteiras/f50-campo-elite-1ps9h/4.webp",
			"/images/chuteiras/f50-campo-elite-1ps9h/5.webp"
		],
		"sizes": [
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			},
			{
				"size": "44",
				"available": true
			}
		],
		"categories": [
			"chuteira-campo",
			"chuteiras",
			"adidas"
		],
		"isNew": true,
		"installment12": 32.36,
		"pix": 295
	},
	{
		"slug": "f50-campo-elite-xwkkd",
		"name": "Chuteira Campo F50 Campo Elite",
		"price": 299,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/chuteiras/f50-campo-elite-xwkkd/1.webp",
			"/images/chuteiras/f50-campo-elite-xwkkd/2.webp",
			"/images/chuteiras/f50-campo-elite-xwkkd/3.webp",
			"/images/chuteiras/f50-campo-elite-xwkkd/4.webp",
			"/images/chuteiras/f50-campo-elite-xwkkd/5.webp"
		],
		"sizes": [
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			},
			{
				"size": "44",
				"available": true
			}
		],
		"categories": [
			"chuteira-campo",
			"chuteiras",
			"adidas"
		],
		"isNew": true,
		"installment12": 32.36,
		"pix": 295
	},
	{
		"slug": "phantom-gx6-elite-vinho-j8pkc",
		"name": "Chuteira Society Phantom GX6 Elite Vinho",
		"price": 299,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/chuteiras/phantom-gx6-elite-vinho-j8pkc/1.webp",
			"/images/chuteiras/phantom-gx6-elite-vinho-j8pkc/2.webp",
			"/images/chuteiras/phantom-gx6-elite-vinho-j8pkc/3.webp",
			"/images/chuteiras/phantom-gx6-elite-vinho-j8pkc/4.webp",
			"/images/chuteiras/phantom-gx6-elite-vinho-j8pkc/5.webp"
		],
		"sizes": [
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			},
			{
				"size": "44",
				"available": true
			}
		],
		"categories": [
			"chuteira-society",
			"chuteiras",
			"nike"
		],
		"isNew": true,
		"installment12": 32.36,
		"pix": 295
	},
	{
		"slug": "phantom-gx6-elite-rose-y7ym2",
		"name": "Chuteira Society Phantom GX6 Elite Rose",
		"price": 299,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/chuteiras/phantom-gx6-elite-rose-y7ym2/1.webp",
			"/images/chuteiras/phantom-gx6-elite-rose-y7ym2/2.webp",
			"/images/chuteiras/phantom-gx6-elite-rose-y7ym2/3.webp",
			"/images/chuteiras/phantom-gx6-elite-rose-y7ym2/4.webp",
			"/images/chuteiras/phantom-gx6-elite-rose-y7ym2/5.webp"
		],
		"sizes": [
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			},
			{
				"size": "44",
				"available": true
			}
		],
		"categories": [
			"chuteira-society",
			"chuteiras",
			"nike"
		],
		"isNew": true,
		"installment12": 32.36,
		"pix": 295
	},
	{
		"slug": "phantom-gx6-elite-roxo-1cu28",
		"name": "Chuteira Society Phantom GX6 Elite Roxo",
		"price": 299,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/chuteiras/phantom-gx6-elite-roxo-1cu28/1.webp",
			"/images/chuteiras/phantom-gx6-elite-roxo-1cu28/2.webp",
			"/images/chuteiras/phantom-gx6-elite-roxo-1cu28/3.webp",
			"/images/chuteiras/phantom-gx6-elite-roxo-1cu28/4.webp",
			"/images/chuteiras/phantom-gx6-elite-roxo-1cu28/5.webp"
		],
		"sizes": [
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			},
			{
				"size": "44",
				"available": true
			}
		],
		"categories": [
			"chuteira-society",
			"chuteiras",
			"nike"
		],
		"isNew": true,
		"installment12": 32.36,
		"pix": 295
	},
	{
		"slug": "phantom-gx6-elite-17v3n",
		"name": "Chuteira Society Phantom GX6 Elite",
		"price": 299,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/chuteiras/phantom-gx6-elite-17v3n/1.webp",
			"/images/chuteiras/phantom-gx6-elite-17v3n/2.webp",
			"/images/chuteiras/phantom-gx6-elite-17v3n/3.webp",
			"/images/chuteiras/phantom-gx6-elite-17v3n/4.webp",
			"/images/chuteiras/phantom-gx6-elite-17v3n/5.webp"
		],
		"sizes": [
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			},
			{
				"size": "44",
				"available": true
			}
		],
		"categories": [
			"chuteira-society",
			"chuteiras",
			"nike"
		],
		"isNew": true,
		"installment12": 32.36,
		"pix": 295
	},
	{
		"slug": "chuteira-de-futebol-de-campo-trava-alta-verde-fluorescente-neon-1rnlm",
		"name": "Chuteira Campo Air Zoom Mercurial Vapor 16 Elite FG Verde/Preto",
		"price": 299,
		"comparePrice": null,
		"label": null,
		"images": ["/images/chuteiras/chuteira-de-futebol-de-campo-trava-alta-verde-fluorescente-neon-1rnlm/1.webp", "/images/chuteiras/chuteira-de-futebol-de-campo-trava-alta-verde-fluorescente-neon-1rnlm/2.webp"],
		"sizes": [
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			},
			{
				"size": "44",
				"available": true
			}
		],
		"categories": [
			"chuteira-campo",
			"chuteiras",
			"nike",
			"mercurial"
		],
		"isNew": true,
		"installment12": 32.36,
		"pix": 295
	},
	{
		"slug": "sla-1v7tl",
		"name": "Chuteira Futsal Joma Top Flex Rebound Mundial 2024 Indoor",
		"price": 299,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/chuteiras/sla-1v7tl/1.webp",
			"/images/chuteiras/sla-1v7tl/2.webp",
			"/images/chuteiras/sla-1v7tl/3.webp",
			"/images/chuteiras/sla-1v7tl/4.webp"
		],
		"sizes": [
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			},
			{
				"size": "44",
				"available": true
			}
		],
		"categories": [
			"chuteira-futsal",
			"chuteiras",
			"joma"
		],
		"isNew": true,
		"installment12": 32.36,
		"pix": 295
	},
	{
		"slug": "adidas-f50-elite-roxo-branco-campo-wa02",
		"name": "Chuteira Campo Adidas F50 Elite FG Roxo/Branco",
		"price": 299,
		"comparePrice": null,
		"label": null,
		"images": ["/images/chuteiras/adidas-f50-elite-roxo-branco-campo-wa02/1.webp"],
		"sizes": [
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			},
			{
				"size": "44",
				"available": true
			}
		],
		"categories": [
			"chuteira-campo",
			"chuteiras",
			"adidas"
		],
		"isNew": true,
		"installment12": 32.36,
		"pix": 295
	},
	{
		"slug": "adidas-f50-pro-branco-vermelho-society-wa04",
		"name": "Chuteira Society Adidas F50 Pro TF Branco/Vermelho",
		"price": 299,
		"comparePrice": null,
		"label": null,
		"images": ["/images/chuteiras/adidas-f50-pro-branco-vermelho-society-wa04/1.webp"],
		"sizes": [
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			},
			{
				"size": "44",
				"available": true
			}
		],
		"categories": [
			"chuteira-society",
			"chuteiras",
			"adidas"
		],
		"isNew": true,
		"installment12": 32.36,
		"pix": 295
	},
	{
		"slug": "nike-phantom-6-elite-branco-verde-campo-wa09",
		"name": "Chuteira Campo Nike Phantom 6 Elite FG Branco/Verde",
		"price": 299,
		"comparePrice": null,
		"label": null,
		"images": ["/images/chuteiras/nike-phantom-6-elite-branco-verde-campo-wa09/1.webp"],
		"sizes": [
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			},
			{
				"size": "44",
				"available": true
			}
		],
		"categories": [
			"chuteira-campo",
			"chuteiras",
			"nike"
		],
		"isNew": true,
		"installment12": 32.36,
		"pix": 295
	},
	{
		"slug": "nike-phantom-6-elite-azul-claro-rosa-campo-wa10",
		"name": "Chuteira Campo Nike Phantom 6 Elite FG Azul Claro/Rosa",
		"price": 299,
		"comparePrice": null,
		"label": null,
		"images": ["/images/chuteiras/nike-phantom-6-elite-azul-claro-rosa-campo-wa10/1.webp"],
		"sizes": [
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			},
			{
				"size": "44",
				"available": true
			}
		],
		"categories": [
			"chuteira-campo",
			"chuteiras",
			"nike"
		],
		"isNew": true,
		"installment12": 32.36,
		"pix": 295
	},
	{
		"slug": "nike-phantom-6-elite-branco-azul-rosa-campo-wa11",
		"name": "Chuteira Campo Nike Phantom 6 Elite FG Branco/Azul/Rosa",
		"price": 299,
		"comparePrice": null,
		"label": null,
		"images": ["/images/chuteiras/nike-phantom-6-elite-branco-azul-rosa-campo-wa11/1.webp"],
		"sizes": [
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			},
			{
				"size": "44",
				"available": true
			}
		],
		"categories": [
			"chuteira-campo",
			"chuteiras",
			"nike"
		],
		"isNew": true,
		"installment12": 32.36,
		"pix": 295
	},
	{
		"slug": "nike-phantom-6-elite-cinza-azul-marinho-campo-wa14",
		"name": "Chuteira Campo Nike Phantom 6 Elite FG Cinza/Azul Marinho",
		"price": 299,
		"comparePrice": null,
		"label": null,
		"images": ["/images/chuteiras/nike-phantom-6-elite-cinza-azul-marinho-campo-wa14/1.webp"],
		"sizes": [
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			},
			{
				"size": "44",
				"available": true
			}
		],
		"categories": [
			"chuteira-campo",
			"chuteiras",
			"nike"
		],
		"isNew": true,
		"installment12": 32.36,
		"pix": 295
	},
	{
		"slug": "nike-phantom-6-elite-amarelo-neon-rosa-campo-wa15",
		"name": "Chuteira Campo Nike Phantom 6 Elite FG Amarelo Neon/Rosa",
		"price": 299,
		"comparePrice": null,
		"label": null,
		"images": ["/images/chuteiras/nike-phantom-6-elite-amarelo-neon-rosa-campo-wa15/1.webp"],
		"sizes": [
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			},
			{
				"size": "44",
				"available": true
			}
		],
		"categories": [
			"chuteira-campo",
			"chuteiras",
			"nike"
		],
		"isNew": true,
		"installment12": 32.36,
		"pix": 295
	},
	{
		"slug": "nike-phantom-6-elite-vermelho-rosa-campo-wa16",
		"name": "Chuteira Campo Nike Phantom 6 Elite FG Vermelho/Rosa",
		"price": 299,
		"comparePrice": null,
		"label": null,
		"images": ["/images/chuteiras/nike-phantom-6-elite-vermelho-rosa-campo-wa16/1.webp"],
		"sizes": [
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			},
			{
				"size": "44",
				"available": true
			}
		],
		"categories": [
			"chuteira-campo",
			"chuteiras",
			"nike"
		],
		"isNew": true,
		"installment12": 32.36,
		"pix": 295
	},
	{
		"slug": "nike-phantom-6-elite-branco-laranja-campo-wa18",
		"name": "Chuteira Campo Nike Phantom 6 Elite FG Branco/Laranja",
		"price": 299,
		"comparePrice": null,
		"label": null,
		"images": ["/images/chuteiras/nike-phantom-6-elite-branco-laranja-campo-wa18/1.webp"],
		"sizes": [
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			},
			{
				"size": "44",
				"available": true
			}
		],
		"categories": [
			"chuteira-campo",
			"chuteiras",
			"nike"
		],
		"isNew": true,
		"installment12": 32.36,
		"pix": 295
	},
	{
		"slug": "nike-phantom-6-elite-preto-azul-galaxy-campo-wa19",
		"name": "Chuteira Campo Nike Phantom 6 Elite FG Preto/Azul Galaxy",
		"price": 299,
		"comparePrice": null,
		"label": null,
		"images": ["/images/chuteiras/nike-phantom-6-elite-preto-azul-galaxy-campo-wa19/1.webp"],
		"sizes": [
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			},
			{
				"size": "44",
				"available": true
			}
		],
		"categories": [
			"chuteira-campo",
			"chuteiras",
			"nike"
		],
		"isNew": true,
		"installment12": 32.36,
		"pix": 295
	},
	{
		"slug": "nike-phantom-6-elite-verde-agua-limao-campo-wa20",
		"name": "Chuteira Campo Nike Phantom 6 Elite FG Verde Água/Limão",
		"price": 299,
		"comparePrice": null,
		"label": null,
		"images": ["/images/chuteiras/nike-phantom-6-elite-verde-agua-limao-campo-wa20/1.webp"],
		"sizes": [
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			},
			{
				"size": "44",
				"available": true
			}
		],
		"categories": [
			"chuteira-campo",
			"chuteiras",
			"nike"
		],
		"isNew": true,
		"installment12": 32.36,
		"pix": 295
	},
	{
		"slug": "nike-phantom-6-elite-azul-verde-limao-campo-wa21",
		"name": "Chuteira Campo Nike Phantom 6 Elite FG Azul/Verde Limão",
		"price": 299,
		"comparePrice": null,
		"label": null,
		"images": ["/images/chuteiras/nike-phantom-6-elite-azul-verde-limao-campo-wa21/1.webp"],
		"sizes": [
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			},
			{
				"size": "44",
				"available": true
			}
		],
		"categories": [
			"chuteira-campo",
			"chuteiras",
			"nike"
		],
		"isNew": true,
		"installment12": 32.36,
		"pix": 295
	},
	{
		"slug": "nike-phantom-6-elite-amarelo-cinza-campo-wa22",
		"name": "Chuteira Campo Nike Phantom 6 Elite FG Amarelo/Cinza",
		"price": 299,
		"comparePrice": null,
		"label": null,
		"images": ["/images/chuteiras/nike-phantom-6-elite-amarelo-cinza-campo-wa22/1.webp"],
		"sizes": [
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			},
			{
				"size": "44",
				"available": true
			}
		],
		"categories": [
			"chuteira-campo",
			"chuteiras",
			"nike"
		],
		"isNew": true,
		"installment12": 32.36,
		"pix": 295
	},
	{
		"slug": "nike-phantom-6-elite-preto-azul-dourado-campo-wa23",
		"name": "Chuteira Campo Nike Phantom 6 Elite FG Preto/Azul/Dourado",
		"price": 299,
		"comparePrice": null,
		"label": null,
		"images": ["/images/chuteiras/nike-phantom-6-elite-preto-azul-dourado-campo-wa23/1.webp"],
		"sizes": [
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			},
			{
				"size": "44",
				"available": true
			}
		],
		"categories": [
			"chuteira-campo",
			"chuteiras",
			"nike"
		],
		"isNew": true,
		"installment12": 32.36,
		"pix": 295
	},
	{
		"slug": "nike-phantom-6-elite-lilas-vermelho-campo-wa24",
		"name": "Chuteira Campo Nike Phantom 6 Elite FG Lilás/Vermelho",
		"price": 299,
		"comparePrice": null,
		"label": null,
		"images": ["/images/chuteiras/nike-phantom-6-elite-lilas-vermelho-campo-wa24/1.webp"],
		"sizes": [
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			},
			{
				"size": "44",
				"available": true
			}
		],
		"categories": [
			"chuteira-campo",
			"chuteiras",
			"nike"
		],
		"isNew": true,
		"installment12": 32.36,
		"pix": 295
	},
	{
		"slug": "nike-phantom-6-elite-branco-azul-royal-campo-wa25",
		"name": "Chuteira Campo Nike Phantom 6 Elite FG Branco/Azul Royal",
		"price": 299,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/chuteiras/nike-phantom-6-elite-branco-azul-royal-campo-wa25/v2-1.webp",
			"/images/chuteiras/nike-phantom-6-elite-branco-azul-royal-campo-wa25/v2-2.webp",
			"/images/chuteiras/nike-phantom-6-elite-branco-azul-royal-campo-wa25/v2-3.webp",
			"/images/chuteiras/nike-phantom-6-elite-branco-azul-royal-campo-wa25/v2-4.webp",
			"/images/chuteiras/nike-phantom-6-elite-branco-azul-royal-campo-wa25/v2-5.webp"
		],
		"sizes": [
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			},
			{
				"size": "44",
				"available": true
			}
		],
		"categories": [
			"chuteira-campo",
			"chuteiras",
			"nike"
		],
		"isNew": true,
		"installment12": 32.36,
		"pix": 295
	},
	{
		"slug": "nike-phantom-6-elite-verde-neon-campo-wa26",
		"name": "Chuteira Campo Nike Phantom 6 Elite FG Verde Neon",
		"price": 299,
		"comparePrice": null,
		"label": null,
		"images": ["/images/chuteiras/nike-phantom-6-elite-verde-neon-campo-wa26/1.webp"],
		"sizes": [
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			},
			{
				"size": "44",
				"available": true
			}
		],
		"categories": [
			"chuteira-campo",
			"chuteiras",
			"nike"
		],
		"isNew": true,
		"installment12": 32.36,
		"pix": 295
	},
	{
		"slug": "nike-phantom-6-elite-amarelo-laranja-campo-wa27",
		"name": "Chuteira Campo Nike Phantom 6 Elite FG Amarelo/Laranja",
		"price": 299,
		"comparePrice": null,
		"label": null,
		"images": ["/images/chuteiras/nike-phantom-6-elite-amarelo-laranja-campo-wa27/1.webp"],
		"sizes": [
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			},
			{
				"size": "44",
				"available": true
			}
		],
		"categories": [
			"chuteira-campo",
			"chuteiras",
			"nike"
		],
		"isNew": true,
		"installment12": 32.36,
		"pix": 295
	},
	{
		"slug": "nike-phantom-6-elite-preto-dourado-campo-wa28",
		"name": "Chuteira Campo Nike Phantom 6 Elite FG Preto/Dourado",
		"price": 299,
		"comparePrice": null,
		"label": null,
		"images": ["/images/chuteiras/nike-phantom-6-elite-preto-dourado-campo-wa28/1.webp"],
		"sizes": [
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			},
			{
				"size": "44",
				"available": true
			}
		],
		"categories": [
			"chuteira-campo",
			"chuteiras",
			"nike"
		],
		"isNew": true,
		"installment12": 32.36,
		"pix": 295
	},
	{
		"slug": "nike-phantom-6-elite-azul-claro-laranja-campo-wa29",
		"name": "Chuteira Campo Nike Phantom 6 Elite FG Azul Claro/Laranja",
		"price": 299,
		"comparePrice": null,
		"label": null,
		"images": ["/images/chuteiras/nike-phantom-6-elite-azul-claro-laranja-campo-wa29/1.webp"],
		"sizes": [
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			},
			{
				"size": "44",
				"available": true
			}
		],
		"categories": [
			"chuteira-campo",
			"chuteiras",
			"nike"
		],
		"isNew": true,
		"installment12": 32.36,
		"pix": 295
	},
	{
		"slug": "nike-phantom-6-elite-preto-vermelho-campo-wa30",
		"name": "Chuteira Campo Nike Phantom 6 Elite FG Preto/Vermelho",
		"price": 299,
		"comparePrice": null,
		"label": null,
		"images": ["/images/chuteiras/nike-phantom-6-elite-preto-vermelho-campo-wa30/1.webp"],
		"sizes": [
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			},
			{
				"size": "44",
				"available": true
			}
		],
		"categories": [
			"chuteira-campo",
			"chuteiras",
			"nike"
		],
		"isNew": true,
		"installment12": 32.36,
		"pix": 295
	},
	{
		"slug": "nike-phantom-6-elite-prata-multicolor-campo-wa31",
		"name": "Chuteira Campo Nike Phantom 6 Elite FG Prata/Multicolor",
		"price": 299,
		"comparePrice": null,
		"label": null,
		"images": ["/images/chuteiras/nike-phantom-6-elite-prata-multicolor-campo-wa31/1.webp"],
		"sizes": [
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			},
			{
				"size": "44",
				"available": true
			}
		],
		"categories": [
			"chuteira-campo",
			"chuteiras",
			"nike"
		],
		"isNew": true,
		"installment12": 32.36,
		"pix": 295
	},
	{
		"slug": "nike-phantom-6-elite-preto-azul-rosa-campo-wa32",
		"name": "Chuteira Campo Nike Phantom 6 Elite FG Preto/Azul/Rosa",
		"price": 299,
		"comparePrice": null,
		"label": null,
		"images": ["/images/chuteiras/nike-phantom-6-elite-preto-azul-rosa-campo-wa32/1.webp"],
		"sizes": [
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			},
			{
				"size": "44",
				"available": true
			}
		],
		"categories": [
			"chuteira-campo",
			"chuteiras",
			"nike"
		],
		"isNew": true,
		"installment12": 32.36,
		"pix": 295
	},
	{
		"slug": "nike-phantom-6-elite-branco-vinho-campo-wa33",
		"name": "Chuteira Campo Nike Phantom 6 Elite FG Branco/Vinho",
		"price": 299,
		"comparePrice": null,
		"label": null,
		"images": ["/images/chuteiras/nike-phantom-6-elite-branco-vinho-campo-wa33/1.webp"],
		"sizes": [
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			},
			{
				"size": "44",
				"available": true
			}
		],
		"categories": [
			"chuteira-campo",
			"chuteiras",
			"nike"
		],
		"isNew": true,
		"installment12": 32.36,
		"pix": 295
	}
];
//#endregion
//#region src/data/tenis.ts
const tenis = [
	{
		"slug": "air-max-tn-plus-barcelona-k14mu",
		"name": "Air Max TN Barcelona",
		"price": 250,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/tenis/air-max-tn-plus-barcelona-k14mu/1.webp",
			"/images/tenis/air-max-tn-plus-barcelona-k14mu/2.webp",
			"/images/tenis/air-max-tn-plus-barcelona-k14mu/3.webp",
			"/images/tenis/air-max-tn-plus-barcelona-k14mu/4.webp",
			"/images/tenis/air-max-tn-plus-barcelona-k14mu/5.webp"
		],
		"sizes": [
			{
				"size": "34",
				"available": true
			},
			{
				"size": "35",
				"available": true
			},
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": ["air-max-tn", "nike"],
		"isNew": true,
		"installment12": 27.06
	},
	{
		"slug": "air-max-tn-plus-blue-z7vhy",
		"name": "Air Max TN Photo Blue Black",
		"price": 250,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/tenis/air-max-tn-plus-blue-z7vhy/1.webp",
			"/images/tenis/air-max-tn-plus-blue-z7vhy/2.webp",
			"/images/tenis/air-max-tn-plus-blue-z7vhy/3.webp",
			"/images/tenis/air-max-tn-plus-blue-z7vhy/4.webp",
			"/images/tenis/air-max-tn-plus-blue-z7vhy/5.webp"
		],
		"sizes": [
			{
				"size": "34",
				"available": true
			},
			{
				"size": "35",
				"available": true
			},
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": ["air-max-tn", "nike"],
		"isNew": true,
		"installment12": 27.06
	},
	{
		"slug": "tn-orange-q07u1",
		"name": "Air Max TN Sunset",
		"price": 250,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/tenis/tn-orange-q07u1/1.webp",
			"/images/tenis/tn-orange-q07u1/2.webp",
			"/images/tenis/tn-orange-q07u1/3.webp",
			"/images/tenis/tn-orange-q07u1/4.webp",
			"/images/tenis/tn-orange-q07u1/5.webp",
			"/images/tenis/tn-orange-q07u1/6.webp"
		],
		"sizes": [
			{
				"size": "34",
				"available": true
			},
			{
				"size": "35",
				"available": true
			},
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": ["air-max-tn", "nike"],
		"isNew": true,
		"installment12": 27.06
	},
	{
		"slug": "air-max-tn-plus-barcelona-orange-nkewm",
		"name": "Air Max TN Barcelona Orange",
		"price": 250,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/tenis/air-max-tn-plus-barcelona-orange-nkewm/1.webp",
			"/images/tenis/air-max-tn-plus-barcelona-orange-nkewm/2.webp",
			"/images/tenis/air-max-tn-plus-barcelona-orange-nkewm/3.webp",
			"/images/tenis/air-max-tn-plus-barcelona-orange-nkewm/4.webp",
			"/images/tenis/air-max-tn-plus-barcelona-orange-nkewm/5.webp"
		],
		"sizes": [
			{
				"size": "34",
				"available": true
			},
			{
				"size": "35",
				"available": true
			},
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": ["air-max-tn", "nike"],
		"isNew": true,
		"installment12": 27.06
	},
	{
		"slug": "air-max-tn-plus-silver-white-11ecb",
		"name": "Air Max TN Black Metallic Silver",
		"price": 250,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/tenis/air-max-tn-plus-silver-white-11ecb/1.webp",
			"/images/tenis/air-max-tn-plus-silver-white-11ecb/2.webp",
			"/images/tenis/air-max-tn-plus-silver-white-11ecb/3.webp",
			"/images/tenis/air-max-tn-plus-silver-white-11ecb/4.webp",
			"/images/tenis/air-max-tn-plus-silver-white-11ecb/5.webp"
		],
		"sizes": [
			{
				"size": "34",
				"available": true
			},
			{
				"size": "35",
				"available": true
			},
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": ["air-max-tn", "nike"],
		"isNew": true,
		"installment12": 27.06
	},
	{
		"slug": "air-max-tn-plus-silver-xddo3",
		"name": "Air Max TN Seafoam",
		"price": 250,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/tenis/air-max-tn-plus-silver-xddo3/1.webp",
			"/images/tenis/air-max-tn-plus-silver-xddo3/2.webp",
			"/images/tenis/air-max-tn-plus-silver-xddo3/3.webp",
			"/images/tenis/air-max-tn-plus-silver-xddo3/4.webp",
			"/images/tenis/air-max-tn-plus-silver-xddo3/5.webp"
		],
		"sizes": [
			{
				"size": "34",
				"available": true
			},
			{
				"size": "35",
				"available": true
			},
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": ["air-max-tn", "nike"],
		"isNew": true,
		"installment12": 27.06
	},
	{
		"slug": "air-max-tn-plus-venom-1rpf5",
		"name": "Air Max TN Venom",
		"price": 250,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/tenis/air-max-tn-plus-venom-1rpf5/1.webp",
			"/images/tenis/air-max-tn-plus-venom-1rpf5/2.webp",
			"/images/tenis/air-max-tn-plus-venom-1rpf5/3.webp",
			"/images/tenis/air-max-tn-plus-venom-1rpf5/4.webp",
			"/images/tenis/air-max-tn-plus-venom-1rpf5/5.webp"
		],
		"sizes": [
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": ["air-max-tn", "nike"],
		"isNew": true,
		"installment12": 27.06
	},
	{
		"slug": "air-max-tn-plus-black-pink-1b0z3",
		"name": "Air Max TN Black Laser Orange Hyper Violet",
		"price": 250,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/tenis/air-max-tn-plus-black-pink-1b0z3/1.webp",
			"/images/tenis/air-max-tn-plus-black-pink-1b0z3/2.webp",
			"/images/tenis/air-max-tn-plus-black-pink-1b0z3/3.webp",
			"/images/tenis/air-max-tn-plus-black-pink-1b0z3/4.webp",
			"/images/tenis/air-max-tn-plus-black-pink-1b0z3/5.webp"
		],
		"sizes": [
			{
				"size": "35",
				"available": true
			},
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": ["air-max-tn", "nike"],
		"isNew": true,
		"installment12": 27.06
	},
	{
		"slug": "air-max-tn-plus-white-blue-r899g",
		"name": "Air Max TN Baltic Blue",
		"price": 250,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/tenis/air-max-tn-plus-white-blue-r899g/1.webp",
			"/images/tenis/air-max-tn-plus-white-blue-r899g/2.webp",
			"/images/tenis/air-max-tn-plus-white-blue-r899g/3.webp",
			"/images/tenis/air-max-tn-plus-white-blue-r899g/4.webp",
			"/images/tenis/air-max-tn-plus-white-blue-r899g/5.webp"
		],
		"sizes": [
			{
				"size": "34",
				"available": true
			},
			{
				"size": "35",
				"available": true
			},
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": ["air-max-tn", "nike"],
		"isNew": true,
		"installment12": 27.06
	},
	{
		"slug": "air-max-tn-plus-black-blue-17t6a",
		"name": "Air Max TN Aurora Green",
		"price": 250,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/tenis/air-max-tn-plus-black-blue-17t6a/1.webp",
			"/images/tenis/air-max-tn-plus-black-blue-17t6a/2.webp",
			"/images/tenis/air-max-tn-plus-black-blue-17t6a/3.webp",
			"/images/tenis/air-max-tn-plus-black-blue-17t6a/4.webp",
			"/images/tenis/air-max-tn-plus-black-blue-17t6a/5.webp"
		],
		"sizes": [
			{
				"size": "34",
				"available": true
			},
			{
				"size": "35",
				"available": true
			},
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": ["air-max-tn", "nike"],
		"isNew": true,
		"installment12": 27.06
	},
	{
		"slug": "air-max-tn-plus-branco-e-preto-pd84h",
		"name": "Air Max TN Oreo",
		"price": 250,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/tenis/air-max-tn-plus-branco-e-preto-pd84h/1.webp",
			"/images/tenis/air-max-tn-plus-branco-e-preto-pd84h/2.webp",
			"/images/tenis/air-max-tn-plus-branco-e-preto-pd84h/3.webp",
			"/images/tenis/air-max-tn-plus-branco-e-preto-pd84h/4.webp",
			"/images/tenis/air-max-tn-plus-branco-e-preto-pd84h/5.webp"
		],
		"sizes": [
			{
				"size": "35",
				"available": true
			},
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": ["air-max-tn", "nike"],
		"isNew": true,
		"installment12": 27.06
	},
	{
		"slug": "air-max-tn-plus-branco-e-rosa-apiff",
		"name": "Air Max TN Pink Rise",
		"price": 250,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/tenis/air-max-tn-plus-branco-e-rosa-apiff/1.webp",
			"/images/tenis/air-max-tn-plus-branco-e-rosa-apiff/2.webp",
			"/images/tenis/air-max-tn-plus-branco-e-rosa-apiff/3.webp",
			"/images/tenis/air-max-tn-plus-branco-e-rosa-apiff/4.webp",
			"/images/tenis/air-max-tn-plus-branco-e-rosa-apiff/5.webp"
		],
		"sizes": [
			{
				"size": "34",
				"available": true
			},
			{
				"size": "35",
				"available": true
			},
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": ["air-max-tn", "nike"],
		"isNew": true,
		"installment12": 27.06
	},
	{
		"slug": "tn-branco-rosa-zjuwu",
		"name": "Air Max TN Reverse Grape",
		"price": 250,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/tenis/tn-branco-rosa-zjuwu/1.webp",
			"/images/tenis/tn-branco-rosa-zjuwu/2.webp",
			"/images/tenis/tn-branco-rosa-zjuwu/3.webp",
			"/images/tenis/tn-branco-rosa-zjuwu/4.webp",
			"/images/tenis/tn-branco-rosa-zjuwu/5.webp"
		],
		"sizes": [
			{
				"size": "35",
				"available": true
			},
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": ["air-max-tn", "nike"],
		"isNew": true,
		"installment12": 27.06
	},
	{
		"slug": "tn-white-lcst-k01lf",
		"name": "Air Max TN Lcst",
		"price": 250,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/tenis/tn-white-lcst-k01lf/1.webp",
			"/images/tenis/tn-white-lcst-k01lf/2.webp",
			"/images/tenis/tn-white-lcst-k01lf/3.webp",
			"/images/tenis/tn-white-lcst-k01lf/4.webp",
			"/images/tenis/tn-white-lcst-k01lf/5.webp"
		],
		"sizes": [
			{
				"size": "34",
				"available": true
			},
			{
				"size": "35",
				"available": true
			},
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": ["air-max-tn", "nike"],
		"isNew": true,
		"installment12": 27.06
	},
	{
		"slug": "tn-dracula-vm-e7p0p",
		"name": "Air Max TN Deadpool",
		"price": 250,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/tenis/tn-dracula-vm-e7p0p/1.webp",
			"/images/tenis/tn-dracula-vm-e7p0p/2.webp",
			"/images/tenis/tn-dracula-vm-e7p0p/3.webp",
			"/images/tenis/tn-dracula-vm-e7p0p/4.webp",
			"/images/tenis/tn-dracula-vm-e7p0p/5.webp"
		],
		"sizes": [
			{
				"size": "34",
				"available": true
			},
			{
				"size": "35",
				"available": true
			},
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": ["air-max-tn", "nike"],
		"isNew": true,
		"installment12": 27.06
	},
	{
		"slug": "wave-prophecy-8-preto-vermelho-155mw",
		"name": "Mizuno Wave Prophecy 9 Azul-Marinho/Vermelho",
		"price": 350,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/tenis/wave-prophecy-8-preto-vermelho-155mw/1.webp",
			"/images/tenis/wave-prophecy-8-preto-vermelho-155mw/2.webp",
			"/images/tenis/wave-prophecy-8-preto-vermelho-155mw/3.webp",
			"/images/tenis/wave-prophecy-8-preto-vermelho-155mw/4.webp",
			"/images/tenis/wave-prophecy-8-preto-vermelho-155mw/5.webp"
		],
		"sizes": [
			{
				"size": "35",
				"available": true
			},
			{
				"size": "36",
				"available": true
			},
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": ["mizuno", "prophecy-9"],
		"isNew": true,
		"installment12": 37.88
	},
	{
		"slug": "wave-prophecy-1-prata-azul-uqrrp",
		"name": "Mizuno Wave Prophecy 1 Prata/Azul",
		"price": 350,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/tenis/wave-prophecy-1-prata-azul-uqrrp/1.webp",
			"/images/tenis/wave-prophecy-1-prata-azul-uqrrp/2.webp",
			"/images/tenis/wave-prophecy-1-prata-azul-uqrrp/3.webp",
			"/images/tenis/wave-prophecy-1-prata-azul-uqrrp/4.webp",
			"/images/tenis/wave-prophecy-1-prata-azul-uqrrp/5.webp"
		],
		"sizes": [
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": ["mizuno", "prophecy-1"],
		"isNew": true,
		"installment12": 37.88
	},
	{
		"slug": "wave-prophecy-15-preto-prata-1bvpa",
		"name": "Mizuno Wave Prophecy 15 Preto/Prata",
		"price": 350,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/tenis/wave-prophecy-15-preto-prata-1bvpa/1.webp",
			"/images/tenis/wave-prophecy-15-preto-prata-1bvpa/2.webp",
			"/images/tenis/wave-prophecy-15-preto-prata-1bvpa/3.webp",
			"/images/tenis/wave-prophecy-15-preto-prata-1bvpa/4.webp",
			"/images/tenis/wave-prophecy-15-preto-prata-1bvpa/5.webp"
		],
		"sizes": [
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": ["mizuno", "prophecy-15"],
		"isNew": true,
		"installment12": 37.88
	},
	{
		"slug": "wave-prophecy-8-preto-cinza-gurwx",
		"name": "Mizuno Wave Prophecy 8 Preto/Cinza",
		"price": 350,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/tenis/wave-prophecy-8-preto-cinza-gurwx/1.webp",
			"/images/tenis/wave-prophecy-8-preto-cinza-gurwx/2.webp",
			"/images/tenis/wave-prophecy-8-preto-cinza-gurwx/3.webp",
			"/images/tenis/wave-prophecy-8-preto-cinza-gurwx/4.webp",
			"/images/tenis/wave-prophecy-8-preto-cinza-gurwx/5.webp"
		],
		"sizes": [
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": ["mizuno", "prophecy-8"],
		"isNew": true,
		"installment12": 37.88
	},
	{
		"slug": "wave-prophecy-8-preto-verde-11vk8",
		"name": "Mizuno Wave Prophecy 8 Preto/Verde",
		"price": 350,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/tenis/wave-prophecy-8-preto-verde-11vk8/1.webp",
			"/images/tenis/wave-prophecy-8-preto-verde-11vk8/2.webp",
			"/images/tenis/wave-prophecy-8-preto-verde-11vk8/3.webp",
			"/images/tenis/wave-prophecy-8-preto-verde-11vk8/4.webp",
			"/images/tenis/wave-prophecy-8-preto-verde-11vk8/5.webp"
		],
		"sizes": [
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": ["mizuno", "prophecy-8"],
		"isNew": true,
		"installment12": 37.88
	},
	{
		"slug": "wave-prophecy-15-branco-vermelho-1ufpc",
		"name": "Mizuno Wave Prophecy 15 Branco/Vermelho",
		"price": 350,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/tenis/wave-prophecy-15-branco-vermelho-1ufpc/1.webp",
			"/images/tenis/wave-prophecy-15-branco-vermelho-1ufpc/2.webp",
			"/images/tenis/wave-prophecy-15-branco-vermelho-1ufpc/3.webp",
			"/images/tenis/wave-prophecy-15-branco-vermelho-1ufpc/4.webp",
			"/images/tenis/wave-prophecy-15-branco-vermelho-1ufpc/5.webp"
		],
		"sizes": [
			{
				"size": "35",
				"available": true
			},
			{
				"size": "36",
				"available": true
			},
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": ["mizuno", "prophecy-15"],
		"isNew": true,
		"installment12": 37.88
	},
	{
		"slug": "wave-prophecy-6-camaleao-e5a07",
		"name": "Mizuno Wave Prophecy 6 Camaleão",
		"price": 350,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/tenis/wave-prophecy-6-camaleao-e5a07/1.webp",
			"/images/tenis/wave-prophecy-6-camaleao-e5a07/2.webp",
			"/images/tenis/wave-prophecy-6-camaleao-e5a07/3.webp",
			"/images/tenis/wave-prophecy-6-camaleao-e5a07/4.webp",
			"/images/tenis/wave-prophecy-6-camaleao-e5a07/5.webp"
		],
		"sizes": [
			{
				"size": "35",
				"available": true
			},
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": ["mizuno", "prophecy-6"],
		"isNew": true,
		"installment12": 37.88
	},
	{
		"slug": "wave-prophecy-8-preto-azul-1tz6w",
		"name": "Mizuno Wave Prophecy 8 Preto/Azul",
		"price": 350,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/tenis/wave-prophecy-8-preto-azul-1tz6w/1.webp",
			"/images/tenis/wave-prophecy-8-preto-azul-1tz6w/2.webp",
			"/images/tenis/wave-prophecy-8-preto-azul-1tz6w/3.webp",
			"/images/tenis/wave-prophecy-8-preto-azul-1tz6w/4.webp",
			"/images/tenis/wave-prophecy-8-preto-azul-1tz6w/5.webp"
		],
		"sizes": [
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": ["mizuno", "prophecy-8"],
		"isNew": true,
		"installment12": 37.88
	},
	{
		"slug": "wave-prophecy-14-preto-vermelho-1dil1",
		"name": "Mizuno Wave Prophecy 14 Preto/Vermelho",
		"price": 350,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/tenis/wave-prophecy-14-preto-vermelho-1dil1/1.webp",
			"/images/tenis/wave-prophecy-14-preto-vermelho-1dil1/2.webp",
			"/images/tenis/wave-prophecy-14-preto-vermelho-1dil1/3.webp",
			"/images/tenis/wave-prophecy-14-preto-vermelho-1dil1/4.webp"
		],
		"sizes": [
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": ["mizuno", "prophecy-14"],
		"isNew": true,
		"installment12": 37.88
	},
	{
		"slug": "wave-prophecy-ls-azul-12704",
		"name": "Mizuno Wave Prophecy LS Navy Blazer",
		"price": 350,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/tenis/wave-prophecy-ls-azul-12704/1.webp",
			"/images/tenis/wave-prophecy-ls-azul-12704/2.webp",
			"/images/tenis/wave-prophecy-ls-azul-12704/3.webp",
			"/images/tenis/wave-prophecy-ls-azul-12704/4.webp",
			"/images/tenis/wave-prophecy-ls-azul-12704/5.webp"
		],
		"sizes": [
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": ["mizuno"],
		"isNew": true,
		"installment12": 37.88
	},
	{
		"slug": "wave-prophecy-ls-cinza-nz6bh",
		"name": "Mizuno Wave Prophecy LS Nimbus Cloud",
		"price": 350,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/tenis/wave-prophecy-ls-cinza-nz6bh/1.webp",
			"/images/tenis/wave-prophecy-ls-cinza-nz6bh/2.webp",
			"/images/tenis/wave-prophecy-ls-cinza-nz6bh/3.webp",
			"/images/tenis/wave-prophecy-ls-cinza-nz6bh/4.webp",
			"/images/tenis/wave-prophecy-ls-cinza-nz6bh/5.webp"
		],
		"sizes": [
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": ["mizuno"],
		"isNew": true,
		"installment12": 37.88
	},
	{
		"slug": "wave-prophecy-ls-areia-m61gz",
		"name": "Mizuno Wave Prophecy LS Wind Chime",
		"price": 350,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/tenis/wave-prophecy-ls-areia-m61gz/1.webp",
			"/images/tenis/wave-prophecy-ls-areia-m61gz/2.webp",
			"/images/tenis/wave-prophecy-ls-areia-m61gz/3.webp",
			"/images/tenis/wave-prophecy-ls-areia-m61gz/4.webp",
			"/images/tenis/wave-prophecy-ls-areia-m61gz/5.webp"
		],
		"sizes": [
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": ["mizuno"],
		"isNew": true,
		"installment12": 37.88
	},
	{
		"slug": "wave-prophecy-beta-1y27d",
		"name": "Mizuno Wave Prophecy Beta 2 Preto/Vermelho",
		"price": 350,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/tenis/wave-prophecy-beta-1y27d/1.webp",
			"/images/tenis/wave-prophecy-beta-1y27d/2.webp",
			"/images/tenis/wave-prophecy-beta-1y27d/3.webp",
			"/images/tenis/wave-prophecy-beta-1y27d/4.webp",
			"/images/tenis/wave-prophecy-beta-1y27d/5.webp"
		],
		"sizes": [
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": ["mizuno"],
		"isNew": true,
		"installment12": 37.88
	},
	{
		"slug": "wave-prophecy-8-silver-blue-yellow-10an9",
		"name": "Mizuno Wave Prophecy 15 Cinza",
		"price": 350,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/tenis/wave-prophecy-8-silver-blue-yellow-10an9/1.webp",
			"/images/tenis/wave-prophecy-8-silver-blue-yellow-10an9/2.webp",
			"/images/tenis/wave-prophecy-8-silver-blue-yellow-10an9/3.webp",
			"/images/tenis/wave-prophecy-8-silver-blue-yellow-10an9/4.webp",
			"/images/tenis/wave-prophecy-8-silver-blue-yellow-10an9/5.webp"
		],
		"sizes": [
			{
				"size": "35",
				"available": true
			},
			{
				"size": "36",
				"available": true
			},
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": ["mizuno", "prophecy-15"],
		"isNew": true,
		"installment12": 37.88
	},
	{
		"slug": "wave-prophecy-6-preto-roxo-lxs4g",
		"name": "Mizuno Wave Prophecy 6 Preto/Roxo",
		"price": 350,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/tenis/wave-prophecy-6-preto-roxo-lxs4g/1.webp",
			"/images/tenis/wave-prophecy-6-preto-roxo-lxs4g/2.webp",
			"/images/tenis/wave-prophecy-6-preto-roxo-lxs4g/3.webp",
			"/images/tenis/wave-prophecy-6-preto-roxo-lxs4g/4.webp"
		],
		"sizes": [
			{
				"size": "35",
				"available": true
			},
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": ["mizuno", "prophecy-6"],
		"isNew": true,
		"installment12": 37.88
	},
	{
		"slug": "wave-prophecy-1-prata-roxo-1htur",
		"name": "Mizuno Wave Prophecy 1 Prata/Roxo",
		"price": 350,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/tenis/wave-prophecy-1-prata-roxo-1htur/1.webp",
			"/images/tenis/wave-prophecy-1-prata-roxo-1htur/2.webp",
			"/images/tenis/wave-prophecy-1-prata-roxo-1htur/3.webp",
			"/images/tenis/wave-prophecy-1-prata-roxo-1htur/4.webp",
			"/images/tenis/wave-prophecy-1-prata-roxo-1htur/5.webp"
		],
		"sizes": [
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": ["mizuno", "prophecy-1"],
		"isNew": true,
		"installment12": 37.88
	},
	{
		"slug": "wave-prophecy-1-preto-1wxte",
		"name": "Mizuno Wave Prophecy 1 Preto",
		"price": 350,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/tenis/wave-prophecy-1-preto-1wxte/1.webp",
			"/images/tenis/wave-prophecy-1-preto-1wxte/2.webp",
			"/images/tenis/wave-prophecy-1-preto-1wxte/3.webp",
			"/images/tenis/wave-prophecy-1-preto-1wxte/4.webp",
			"/images/tenis/wave-prophecy-1-preto-1wxte/5.webp"
		],
		"sizes": [
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": ["mizuno", "prophecy-1"],
		"isNew": true,
		"installment12": 37.88
	},
	{
		"slug": "wave-prophecy-8-cinza-laranja-1np3i",
		"name": "Mizuno Wave Prophecy 8 Cinza/Laranja",
		"price": 350,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/tenis/wave-prophecy-8-cinza-laranja-1np3i/1.webp",
			"/images/tenis/wave-prophecy-8-cinza-laranja-1np3i/2.webp",
			"/images/tenis/wave-prophecy-8-cinza-laranja-1np3i/3.webp",
			"/images/tenis/wave-prophecy-8-cinza-laranja-1np3i/4.webp",
			"/images/tenis/wave-prophecy-8-cinza-laranja-1np3i/5.webp"
		],
		"sizes": [
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": ["mizuno", "prophecy-8"],
		"isNew": true,
		"installment12": 37.88
	},
	{
		"slug": "wave-prophecy-8-branco-dourado-1vw01",
		"name": "Mizuno Wave Prophecy 8 Branco/Dourado",
		"price": 350,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/tenis/wave-prophecy-8-branco-dourado-1vw01/1.webp",
			"/images/tenis/wave-prophecy-8-branco-dourado-1vw01/2.webp",
			"/images/tenis/wave-prophecy-8-branco-dourado-1vw01/3.webp",
			"/images/tenis/wave-prophecy-8-branco-dourado-1vw01/4.webp",
			"/images/tenis/wave-prophecy-8-branco-dourado-1vw01/5.webp"
		],
		"sizes": [
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": ["mizuno", "prophecy-8"],
		"isNew": true,
		"installment12": 37.88
	},
	{
		"slug": "wave-prophecy-8-verde-militar-1g79b",
		"name": "Mizuno Wave Prophecy 8 Verde Militar",
		"price": 350,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/tenis/wave-prophecy-8-verde-militar-1g79b/1.webp",
			"/images/tenis/wave-prophecy-8-verde-militar-1g79b/2.webp",
			"/images/tenis/wave-prophecy-8-verde-militar-1g79b/3.webp",
			"/images/tenis/wave-prophecy-8-verde-militar-1g79b/4.webp",
			"/images/tenis/wave-prophecy-8-verde-militar-1g79b/5.webp"
		],
		"sizes": [
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": ["mizuno", "prophecy-8"],
		"isNew": true,
		"installment12": 37.88
	},
	{
		"slug": "wave-prophecy-8-azul-marinho-mny2p",
		"name": "Mizuno Wave Prophecy 8 Azul Marinho",
		"price": 350,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/tenis/wave-prophecy-8-azul-marinho-mny2p/1.webp",
			"/images/tenis/wave-prophecy-8-azul-marinho-mny2p/2.webp",
			"/images/tenis/wave-prophecy-8-azul-marinho-mny2p/3.webp",
			"/images/tenis/wave-prophecy-8-azul-marinho-mny2p/4.webp",
			"/images/tenis/wave-prophecy-8-azul-marinho-mny2p/5.webp"
		],
		"sizes": [
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": ["mizuno", "prophecy-8"],
		"isNew": true,
		"installment12": 37.88
	},
	{
		"slug": "wave-prophecy-15-branco-1t5sz",
		"name": "Mizuno Wave Prophecy 15 Branco",
		"price": 350,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/tenis/wave-prophecy-15-branco-1t5sz/1.webp",
			"/images/tenis/wave-prophecy-15-branco-1t5sz/2.webp",
			"/images/tenis/wave-prophecy-15-branco-1t5sz/3.webp",
			"/images/tenis/wave-prophecy-15-branco-1t5sz/4.webp"
		],
		"sizes": [
			{
				"size": "35",
				"available": true
			},
			{
				"size": "36",
				"available": true
			},
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": ["mizuno", "prophecy-15"],
		"isNew": true,
		"installment12": 37.88
	},
	{
		"slug": "wave-prophecy-15-preto-prata-118z1",
		"name": "Mizuno Wave Prophecy 15 Preto/Prata",
		"price": 350,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/tenis/wave-prophecy-15-preto-prata-118z1/1.webp",
			"/images/tenis/wave-prophecy-15-preto-prata-118z1/2.webp",
			"/images/tenis/wave-prophecy-15-preto-prata-118z1/3.webp",
			"/images/tenis/wave-prophecy-15-preto-prata-118z1/4.webp"
		],
		"sizes": [
			{
				"size": "35",
				"available": true
			},
			{
				"size": "36",
				"available": true
			},
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": ["mizuno", "prophecy-15"],
		"isNew": true,
		"installment12": 37.88
	},
	{
		"slug": "wave-prophecy-6-azul-rosa-3sho7",
		"name": "Mizuno Wave Prophecy 6 Azul/Rosa",
		"price": 350,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/tenis/wave-prophecy-6-azul-rosa-3sho7/1.webp",
			"/images/tenis/wave-prophecy-6-azul-rosa-3sho7/2.webp",
			"/images/tenis/wave-prophecy-6-azul-rosa-3sho7/3.webp",
			"/images/tenis/wave-prophecy-6-azul-rosa-3sho7/4.webp"
		],
		"sizes": [
			{
				"size": "35",
				"available": true
			},
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": ["mizuno", "prophecy-6"],
		"isNew": true,
		"installment12": 37.88
	},
	{
		"slug": "wave-prophecy-14-silver-green-1owxa",
		"name": "Mizuno Wave Prophecy 14 Silver Green",
		"price": 350,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/tenis/wave-prophecy-14-silver-green-1owxa/1.webp",
			"/images/tenis/wave-prophecy-14-silver-green-1owxa/2.webp",
			"/images/tenis/wave-prophecy-14-silver-green-1owxa/3.webp",
			"/images/tenis/wave-prophecy-14-silver-green-1owxa/4.webp",
			"/images/tenis/wave-prophecy-14-silver-green-1owxa/5.webp"
		],
		"sizes": [
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": ["mizuno", "prophecy-14"],
		"isNew": true,
		"installment12": 37.88
	},
	{
		"slug": "wave-prophecy-13-black-blue-2u917",
		"name": "Mizuno Wave Prophecy 13 Black Blue",
		"price": 350,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/tenis/wave-prophecy-13-black-blue-2u917/1.webp",
			"/images/tenis/wave-prophecy-13-black-blue-2u917/2.webp",
			"/images/tenis/wave-prophecy-13-black-blue-2u917/3.webp",
			"/images/tenis/wave-prophecy-13-black-blue-2u917/4.webp",
			"/images/tenis/wave-prophecy-13-black-blue-2u917/5.webp"
		],
		"sizes": [
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": ["mizuno", "prophecy-13"],
		"isNew": true,
		"installment12": 37.88
	},
	{
		"slug": "wave-prophecy-14-blue-103x6",
		"name": "Mizuno Wave Prophecy 14 Blue",
		"price": 350,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/tenis/wave-prophecy-14-blue-103x6/1.webp",
			"/images/tenis/wave-prophecy-14-blue-103x6/2.webp",
			"/images/tenis/wave-prophecy-14-blue-103x6/3.webp",
			"/images/tenis/wave-prophecy-14-blue-103x6/4.webp",
			"/images/tenis/wave-prophecy-14-blue-103x6/5.webp"
		],
		"sizes": [
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": ["mizuno", "prophecy-14"],
		"isNew": true,
		"installment12": 37.88
	},
	{
		"slug": "wave-prohphecy-14-azul-rosa-12ehg",
		"name": "Mizuno Wave Prophecy 14 Azul Rosa",
		"price": 350,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/tenis/wave-prohphecy-14-azul-rosa-12ehg/1.webp",
			"/images/tenis/wave-prohphecy-14-azul-rosa-12ehg/2.webp",
			"/images/tenis/wave-prohphecy-14-azul-rosa-12ehg/3.webp",
			"/images/tenis/wave-prohphecy-14-azul-rosa-12ehg/4.webp",
			"/images/tenis/wave-prohphecy-14-azul-rosa-12ehg/5.webp"
		],
		"sizes": [
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": ["mizuno", "prophecy-14"],
		"isNew": true,
		"installment12": 37.88
	},
	{
		"slug": "wave-prophecy-14-all-black-a52k4",
		"name": "Mizuno Wave Prophecy 14 All Black",
		"price": 350,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/tenis/wave-prophecy-14-all-black-a52k4/1.webp",
			"/images/tenis/wave-prophecy-14-all-black-a52k4/2.webp",
			"/images/tenis/wave-prophecy-14-all-black-a52k4/3.webp",
			"/images/tenis/wave-prophecy-14-all-black-a52k4/4.webp",
			"/images/tenis/wave-prophecy-14-all-black-a52k4/5.webp"
		],
		"sizes": [
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": ["mizuno", "prophecy-14"],
		"isNew": true,
		"installment12": 37.88
	},
	{
		"slug": "wave-prophecy-beta-2-cinza-13sl7",
		"name": "Mizuno Wave Prophecy Beta 2 Moonlight Ocean White",
		"price": 350,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/tenis/wave-prophecy-beta-2-cinza-13sl7/1.webp",
			"/images/tenis/wave-prophecy-beta-2-cinza-13sl7/2.webp",
			"/images/tenis/wave-prophecy-beta-2-cinza-13sl7/3.webp",
			"/images/tenis/wave-prophecy-beta-2-cinza-13sl7/4.webp",
			"/images/tenis/wave-prophecy-beta-2-cinza-13sl7/5.webp"
		],
		"sizes": [
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": ["mizuno"],
		"isNew": true,
		"installment12": 37.88
	},
	{
		"slug": "wave-prophecy-flor-de-lotus-1b6w1",
		"name": "Mizuno Wave Prophecy LS Future Gardens",
		"price": 350,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/tenis/wave-prophecy-flor-de-lotus-1b6w1/1.webp",
			"/images/tenis/wave-prophecy-flor-de-lotus-1b6w1/2.webp",
			"/images/tenis/wave-prophecy-flor-de-lotus-1b6w1/3.webp",
			"/images/tenis/wave-prophecy-flor-de-lotus-1b6w1/4.webp",
			"/images/tenis/wave-prophecy-flor-de-lotus-1b6w1/5.webp"
		],
		"sizes": [
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": ["mizuno"],
		"isNew": true,
		"installment12": 37.88
	},
	{
		"slug": "wave-prophecy-beta-cinza-azul-a6qw4",
		"name": "Mizuno Wave Prophecy Beta 2 Moonlight Ocean Black",
		"price": 350,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/tenis/wave-prophecy-beta-cinza-azul-a6qw4/1.webp",
			"/images/tenis/wave-prophecy-beta-cinza-azul-a6qw4/2.webp",
			"/images/tenis/wave-prophecy-beta-cinza-azul-a6qw4/3.webp",
			"/images/tenis/wave-prophecy-beta-cinza-azul-a6qw4/4.webp",
			"/images/tenis/wave-prophecy-beta-cinza-azul-a6qw4/5.webp"
		],
		"sizes": [
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": ["mizuno"],
		"isNew": true,
		"installment12": 37.88
	},
	{
		"slug": "wave-prophecy-15-branco-dourado-1acdp",
		"name": "Mizuno Wave Prophecy 15 Branco/Dourado",
		"price": 350,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/tenis/wave-prophecy-15-branco-dourado-1acdp/1.webp",
			"/images/tenis/wave-prophecy-15-branco-dourado-1acdp/2.webp",
			"/images/tenis/wave-prophecy-15-branco-dourado-1acdp/3.webp",
			"/images/tenis/wave-prophecy-15-branco-dourado-1acdp/4.webp",
			"/images/tenis/wave-prophecy-15-branco-dourado-1acdp/5.webp"
		],
		"sizes": [
			{
				"size": "35",
				"available": true
			},
			{
				"size": "36",
				"available": true
			},
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": ["mizuno", "prophecy-15"],
		"isNew": true,
		"installment12": 37.88
	},
	{
		"slug": "wave-prophecy-15-grey-pink-copia-1hymt",
		"name": "Mizuno Wave Prophecy 15 Black-Graphite",
		"price": 350,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/tenis/wave-prophecy-15-grey-pink-copia-1hymt/1.webp",
			"/images/tenis/wave-prophecy-15-grey-pink-copia-1hymt/2.webp",
			"/images/tenis/wave-prophecy-15-grey-pink-copia-1hymt/3.webp",
			"/images/tenis/wave-prophecy-15-grey-pink-copia-1hymt/4.webp",
			"/images/tenis/wave-prophecy-15-grey-pink-copia-1hymt/5.webp"
		],
		"sizes": [
			{
				"size": "35",
				"available": true
			},
			{
				"size": "36",
				"available": true
			},
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": ["mizuno", "prophecy-15"],
		"isNew": true,
		"installment12": 37.88
	},
	{
		"slug": "wave-prophecy-6-preto-dourado-1hy00",
		"name": "Mizuno Wave Prophecy 6 Preto/Dourado",
		"price": 350,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/tenis/wave-prophecy-6-preto-dourado-1hy00/1.webp",
			"/images/tenis/wave-prophecy-6-preto-dourado-1hy00/2.webp",
			"/images/tenis/wave-prophecy-6-preto-dourado-1hy00/3.webp",
			"/images/tenis/wave-prophecy-6-preto-dourado-1hy00/4.webp"
		],
		"sizes": [
			{
				"size": "35",
				"available": true
			},
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": ["mizuno", "prophecy-6"],
		"isNew": true,
		"installment12": 37.88
	},
	{
		"slug": "wave-prophecy-6-cinza-verde-5trk0",
		"name": "Mizuno Wave Prophecy 6 Cinza/Verde",
		"price": 350,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/tenis/wave-prophecy-6-cinza-verde-5trk0/1.webp",
			"/images/tenis/wave-prophecy-6-cinza-verde-5trk0/2.webp",
			"/images/tenis/wave-prophecy-6-cinza-verde-5trk0/3.webp",
			"/images/tenis/wave-prophecy-6-cinza-verde-5trk0/4.webp"
		],
		"sizes": [
			{
				"size": "35",
				"available": true
			},
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": ["mizuno", "prophecy-6"],
		"isNew": true,
		"installment12": 37.88
	},
	{
		"slug": "wave-prophecy-1-preto-laranja-1sy1a",
		"name": "Mizuno Wave Prophecy 1 Preto/Laranja",
		"price": 350,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/tenis/wave-prophecy-1-preto-laranja-1sy1a/1.webp",
			"/images/tenis/wave-prophecy-1-preto-laranja-1sy1a/2.webp",
			"/images/tenis/wave-prophecy-1-preto-laranja-1sy1a/3.webp",
			"/images/tenis/wave-prophecy-1-preto-laranja-1sy1a/4.webp",
			"/images/tenis/wave-prophecy-1-preto-laranja-1sy1a/5.webp"
		],
		"sizes": [
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": ["mizuno", "prophecy-1"],
		"isNew": true,
		"installment12": 37.88
	},
	{
		"slug": "wave-prophecy-15-preto-cinza-1bdpm",
		"name": "Mizuno Wave Prophecy 15 Preto/Cinza",
		"price": 350,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/tenis/wave-prophecy-15-preto-cinza-1bdpm/1.webp",
			"/images/tenis/wave-prophecy-15-preto-cinza-1bdpm/2.webp",
			"/images/tenis/wave-prophecy-15-preto-cinza-1bdpm/3.webp",
			"/images/tenis/wave-prophecy-15-preto-cinza-1bdpm/4.webp",
			"/images/tenis/wave-prophecy-15-preto-cinza-1bdpm/5.webp"
		],
		"sizes": [
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": ["mizuno", "prophecy-15"],
		"isNew": true,
		"installment12": 37.88
	},
	{
		"slug": "wave-prophecy-15-branco-lipox",
		"name": "Mizuno Wave Prophecy 15 Branco",
		"price": 350,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/tenis/wave-prophecy-15-branco-lipox/1.webp",
			"/images/tenis/wave-prophecy-15-branco-lipox/2.webp",
			"/images/tenis/wave-prophecy-15-branco-lipox/3.webp",
			"/images/tenis/wave-prophecy-15-branco-lipox/4.webp",
			"/images/tenis/wave-prophecy-15-branco-lipox/5.webp"
		],
		"sizes": [
			{
				"size": "35",
				"available": true
			},
			{
				"size": "36",
				"available": true
			},
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": ["mizuno", "prophecy-15"],
		"isNew": true,
		"installment12": 37.88
	},
	{
		"slug": "wave-prophecy-15-preto-cinza-1scr1",
		"name": "Mizuno Wave Prophecy 15 Preto/Grafite",
		"price": 350,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/tenis/wave-prophecy-15-preto-cinza-1scr1/1.webp",
			"/images/tenis/wave-prophecy-15-preto-cinza-1scr1/2.webp",
			"/images/tenis/wave-prophecy-15-preto-cinza-1scr1/3.webp",
			"/images/tenis/wave-prophecy-15-preto-cinza-1scr1/4.webp",
			"/images/tenis/wave-prophecy-15-preto-cinza-1scr1/5.webp"
		],
		"sizes": [
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": ["mizuno", "prophecy-15"],
		"isNew": true,
		"installment12": 37.88
	},
	{
		"slug": "wave-prophecy-15-preto-verde-11ysx",
		"name": "Mizuno Wave Prophecy 15 Preto/Verde",
		"price": 350,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/tenis/wave-prophecy-15-preto-verde-11ysx/1.webp",
			"/images/tenis/wave-prophecy-15-preto-verde-11ysx/2.webp",
			"/images/tenis/wave-prophecy-15-preto-verde-11ysx/3.webp",
			"/images/tenis/wave-prophecy-15-preto-verde-11ysx/4.webp",
			"/images/tenis/wave-prophecy-15-preto-verde-11ysx/5.webp"
		],
		"sizes": [
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": ["mizuno", "prophecy-15"],
		"isNew": true,
		"installment12": 37.88
	},
	{
		"slug": "wave-prophecy-15-cinza-azul-2k1hj",
		"name": "Mizuno Wave Prophecy 15 Cinza/Azul",
		"price": 350,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/tenis/wave-prophecy-15-cinza-azul-2k1hj/1.webp",
			"/images/tenis/wave-prophecy-15-cinza-azul-2k1hj/2.webp",
			"/images/tenis/wave-prophecy-15-cinza-azul-2k1hj/3.webp",
			"/images/tenis/wave-prophecy-15-cinza-azul-2k1hj/4.webp",
			"/images/tenis/wave-prophecy-15-cinza-azul-2k1hj/5.webp"
		],
		"sizes": [
			{
				"size": "35",
				"available": true
			},
			{
				"size": "36",
				"available": true
			},
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": ["mizuno", "prophecy-15"],
		"isNew": true,
		"installment12": 37.88
	},
	{
		"slug": "wave-prophecy-7-preto-rosa-th7eu",
		"name": "Mizuno Wave Prophecy 7 Preto/Rosa",
		"price": 350,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/tenis/wave-prophecy-7-preto-rosa-th7eu/1.webp",
			"/images/tenis/wave-prophecy-7-preto-rosa-th7eu/2.webp",
			"/images/tenis/wave-prophecy-7-preto-rosa-th7eu/3.webp",
			"/images/tenis/wave-prophecy-7-preto-rosa-th7eu/4.webp",
			"/images/tenis/wave-prophecy-7-preto-rosa-th7eu/5.webp"
		],
		"sizes": [
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": ["mizuno", "prophecy-7"],
		"isNew": true,
		"installment12": 37.88
	},
	{
		"slug": "wave-prophecy-7-azul-bebe-39rxk",
		"name": "Mizuno Wave Prophecy 7 Azul Bebê",
		"price": 350,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/tenis/wave-prophecy-7-azul-bebe-39rxk/1.webp",
			"/images/tenis/wave-prophecy-7-azul-bebe-39rxk/2.webp",
			"/images/tenis/wave-prophecy-7-azul-bebe-39rxk/3.webp",
			"/images/tenis/wave-prophecy-7-azul-bebe-39rxk/4.webp",
			"/images/tenis/wave-prophecy-7-azul-bebe-39rxk/5.webp"
		],
		"sizes": [
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": ["mizuno", "prophecy-7"],
		"isNew": true,
		"installment12": 37.88
	},
	{
		"slug": "wave-prophecy-7-acai-1l6we",
		"name": "Mizuno Wave Prophecy 7 Açaí",
		"price": 350,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/tenis/wave-prophecy-7-acai-1l6we/1.webp",
			"/images/tenis/wave-prophecy-7-acai-1l6we/2.webp",
			"/images/tenis/wave-prophecy-7-acai-1l6we/3.webp",
			"/images/tenis/wave-prophecy-7-acai-1l6we/4.webp",
			"/images/tenis/wave-prophecy-7-acai-1l6we/5.webp"
		],
		"sizes": [
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": ["mizuno", "prophecy-7"],
		"isNew": true,
		"installment12": 37.88
	},
	{
		"slug": "wave-prophecy-7-grafite-azul-9yxm9",
		"name": "Mizuno Wave Prophecy 7 Grafite/Azul",
		"price": 350,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/tenis/wave-prophecy-7-grafite-azul-9yxm9/1.webp",
			"/images/tenis/wave-prophecy-7-grafite-azul-9yxm9/2.webp",
			"/images/tenis/wave-prophecy-7-grafite-azul-9yxm9/3.webp",
			"/images/tenis/wave-prophecy-7-grafite-azul-9yxm9/4.webp",
			"/images/tenis/wave-prophecy-7-grafite-azul-9yxm9/5.webp"
		],
		"sizes": [
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": ["mizuno", "prophecy-7"],
		"isNew": true,
		"installment12": 37.88
	},
	{
		"slug": "wave-prophecy-7-camaleao-ytabz",
		"name": "Mizuno Wave Prophecy 7 Camaleão",
		"price": 350,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/tenis/wave-prophecy-7-camaleao-ytabz/1.webp",
			"/images/tenis/wave-prophecy-7-camaleao-ytabz/2.webp",
			"/images/tenis/wave-prophecy-7-camaleao-ytabz/3.webp",
			"/images/tenis/wave-prophecy-7-camaleao-ytabz/4.webp",
			"/images/tenis/wave-prophecy-7-camaleao-ytabz/5.webp"
		],
		"sizes": [
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": ["mizuno", "prophecy-7"],
		"isNew": true,
		"installment12": 37.88
	},
	{
		"slug": "wave-prophecy-7-branco-1k8h8",
		"name": "Mizuno Wave Prophecy 7 Branco",
		"price": 350,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/tenis/wave-prophecy-7-branco-1k8h8/1.webp",
			"/images/tenis/wave-prophecy-7-branco-1k8h8/2.webp",
			"/images/tenis/wave-prophecy-7-branco-1k8h8/3.webp",
			"/images/tenis/wave-prophecy-7-branco-1k8h8/4.webp",
			"/images/tenis/wave-prophecy-7-branco-1k8h8/5.webp"
		],
		"sizes": [
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": ["mizuno", "prophecy-7"],
		"isNew": true,
		"installment12": 37.88
	},
	{
		"slug": "wave-prophecy-6-branco-153cm",
		"name": "Mizuno Wave Prophecy 6 Branco",
		"price": 350,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/tenis/wave-prophecy-6-branco-153cm/1.webp",
			"/images/tenis/wave-prophecy-6-branco-153cm/2.webp",
			"/images/tenis/wave-prophecy-6-branco-153cm/3.webp",
			"/images/tenis/wave-prophecy-6-branco-153cm/4.webp",
			"/images/tenis/wave-prophecy-6-branco-153cm/5.webp"
		],
		"sizes": [
			{
				"size": "35",
				"available": true
			},
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": ["mizuno", "prophecy-6"],
		"isNew": true,
		"installment12": 37.88
	},
	{
		"slug": "wave-prophecy-6-azul-claro-1bo6z",
		"name": "Mizuno Wave Prophecy 6 Azul Claro",
		"price": 350,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/tenis/wave-prophecy-6-azul-claro-1bo6z/1.webp",
			"/images/tenis/wave-prophecy-6-azul-claro-1bo6z/2.webp",
			"/images/tenis/wave-prophecy-6-azul-claro-1bo6z/3.webp",
			"/images/tenis/wave-prophecy-6-azul-claro-1bo6z/4.webp",
			"/images/tenis/wave-prophecy-6-azul-claro-1bo6z/5.webp"
		],
		"sizes": [
			{
				"size": "35",
				"available": true
			},
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": ["mizuno", "prophecy-6"],
		"isNew": true,
		"installment12": 37.88
	},
	{
		"slug": "wave-prophecy-8-azul-rosa-jldke",
		"name": "Mizuno Wave Prophecy 8 Azul/Rosa",
		"price": 350,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/tenis/wave-prophecy-8-azul-rosa-jldke/1.webp",
			"/images/tenis/wave-prophecy-8-azul-rosa-jldke/2.webp",
			"/images/tenis/wave-prophecy-8-azul-rosa-jldke/3.webp",
			"/images/tenis/wave-prophecy-8-azul-rosa-jldke/4.webp",
			"/images/tenis/wave-prophecy-8-azul-rosa-jldke/5.webp"
		],
		"sizes": [
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": ["mizuno", "prophecy-8"],
		"isNew": true,
		"installment12": 37.88
	},
	{
		"slug": "wave-prophecy-8-preto-1mkbm",
		"name": "Mizuno Wave Prophecy 8 Preto",
		"price": 350,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/tenis/wave-prophecy-8-preto-1mkbm/1.webp",
			"/images/tenis/wave-prophecy-8-preto-1mkbm/2.webp",
			"/images/tenis/wave-prophecy-8-preto-1mkbm/3.webp",
			"/images/tenis/wave-prophecy-8-preto-1mkbm/4.webp",
			"/images/tenis/wave-prophecy-8-preto-1mkbm/5.webp"
		],
		"sizes": [
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": ["mizuno", "prophecy-8"],
		"isNew": true,
		"installment12": 37.88
	},
	{
		"slug": "wave-prophecy-8-preto-dourado-73uqo",
		"name": "Mizuno Wave Prophecy 8 Preto/Dourado",
		"price": 350,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/tenis/wave-prophecy-8-preto-dourado-73uqo/1.webp",
			"/images/tenis/wave-prophecy-8-preto-dourado-73uqo/2.webp",
			"/images/tenis/wave-prophecy-8-preto-dourado-73uqo/3.webp",
			"/images/tenis/wave-prophecy-8-preto-dourado-73uqo/4.webp",
			"/images/tenis/wave-prophecy-8-preto-dourado-73uqo/5.webp"
		],
		"sizes": [
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": ["mizuno", "prophecy-8"],
		"isNew": true,
		"installment12": 37.88
	},
	{
		"slug": "wave-prophecy-8-azul-claro-1evq6",
		"name": "Mizuno Wave Prophecy 8 Azul Claro",
		"price": 350,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/tenis/wave-prophecy-8-azul-claro-1evq6/1.webp",
			"/images/tenis/wave-prophecy-8-azul-claro-1evq6/2.webp",
			"/images/tenis/wave-prophecy-8-azul-claro-1evq6/3.webp",
			"/images/tenis/wave-prophecy-8-azul-claro-1evq6/4.webp",
			"/images/tenis/wave-prophecy-8-azul-claro-1evq6/5.webp"
		],
		"sizes": [
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": ["mizuno", "prophecy-8"],
		"isNew": true,
		"installment12": 37.88
	},
	{
		"slug": "wave-prophecy-8-azul-bebe-j6r50",
		"name": "Mizuno Wave Prophecy 8 Azul Bebê",
		"price": 350,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/tenis/wave-prophecy-8-azul-bebe-j6r50/1.webp",
			"/images/tenis/wave-prophecy-8-azul-bebe-j6r50/2.webp",
			"/images/tenis/wave-prophecy-8-azul-bebe-j6r50/3.webp",
			"/images/tenis/wave-prophecy-8-azul-bebe-j6r50/4.webp",
			"/images/tenis/wave-prophecy-8-azul-bebe-j6r50/5.webp"
		],
		"sizes": [
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": ["mizuno", "prophecy-8"],
		"isNew": true,
		"installment12": 37.88
	},
	{
		"slug": "wave-prophecy-15-preto-cinza-1juza",
		"name": "Mizuno Wave Prophecy 15 Preto/Cinza",
		"price": 350,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/tenis/wave-prophecy-15-preto-cinza-1juza/1.webp",
			"/images/tenis/wave-prophecy-15-preto-cinza-1juza/2.webp",
			"/images/tenis/wave-prophecy-15-preto-cinza-1juza/3.webp"
		],
		"sizes": [
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": ["mizuno", "prophecy-15"],
		"isNew": true,
		"installment12": 37.88
	},
	{
		"slug": "wave-prophecy-15-roxo-beujn",
		"name": "Mizuno Wave Prophecy 15 Roxo",
		"price": 350,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/tenis/wave-prophecy-15-roxo-beujn/1.webp",
			"/images/tenis/wave-prophecy-15-roxo-beujn/2.webp",
			"/images/tenis/wave-prophecy-15-roxo-beujn/3.webp",
			"/images/tenis/wave-prophecy-15-roxo-beujn/4.webp"
		],
		"sizes": [
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": ["mizuno", "prophecy-15"],
		"isNew": true,
		"installment12": 37.88
	},
	{
		"slug": "wave-prophecy-14-preto-vermelho-1vrr1",
		"name": "Mizuno Wave Prophecy 6 Branco",
		"price": 350,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/tenis/wave-prophecy-14-preto-vermelho-1vrr1/1.webp",
			"/images/tenis/wave-prophecy-14-preto-vermelho-1vrr1/2.webp",
			"/images/tenis/wave-prophecy-14-preto-vermelho-1vrr1/3.webp",
			"/images/tenis/wave-prophecy-14-preto-vermelho-1vrr1/4.webp",
			"/images/tenis/wave-prophecy-14-preto-vermelho-1vrr1/5.webp",
			"/images/tenis/wave-prophecy-14-preto-vermelho-1vrr1/6.webp",
			"/images/tenis/wave-prophecy-14-preto-vermelho-1vrr1/7.webp",
			"/images/tenis/wave-prophecy-14-preto-vermelho-1vrr1/8.webp"
		],
		"sizes": [
			{
				"size": "35",
				"available": true
			},
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": ["mizuno", "prophecy-6"],
		"isNew": true,
		"installment12": 37.88
	},
	{
		"slug": "sla-kskbc",
		"name": "Mizuno Wave Prophecy 15 Preto/Verde",
		"price": 350,
		"comparePrice": null,
		"label": null,
		"images": [
			"/images/tenis/sla-kskbc/1.webp",
			"/images/tenis/sla-kskbc/2.webp",
			"/images/tenis/sla-kskbc/3.webp",
			"/images/tenis/sla-kskbc/4.webp"
		],
		"sizes": [
			{
				"size": "35",
				"available": true
			},
			{
				"size": "36",
				"available": true
			},
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": ["mizuno", "prophecy-15"],
		"isNew": true,
		"installment12": 37.88
	}
];
//#endregion
//#region src/data/painel.ts
const painel = [];
const painelAjustes = {};
/** Aplica os ajustes do dono: some com o removido e troca só os campos ajustados. */
function aplicarAjustes(list) {
	return list.filter((p) => !painelAjustes[p.slug]?.removed).map((p) => {
		const a = painelAjustes[p.slug];
		if (!a) return p;
		const { removed: _r, ...campos } = a;
		return {
			...p,
			...campos
		};
	});
}
//#endregion
//#region src/data/products.ts
const baseProducts = [
	{
		"slug": "adizero-pro-4-brown-and-black",
		"name": "Adizero Pro 4 “Brown and Black”",
		"price": 349,
		"comparePrice": 599,
		"label": null,
		"images": ["/images/chuteira.webp"],
		"sizes": [
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": [
			"2-pares-500",
			"adizero",
			"esportivos",
			"promocoes"
		],
		"isNew": false,
		"installment12": 37.77
	},
	{
		"slug": "adizero-pro-4-black-and-white",
		"name": "Adizero Pro 4 “Black and White”",
		"price": 349,
		"comparePrice": 599,
		"label": null,
		"images": ["/images/chuteira2.webp"],
		"sizes": [
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": [
			"2-pares-500",
			"adizero",
			"esportivos",
			"promocoes"
		],
		"isNew": false,
		"installment12": 37.77
	},
	{
		"slug": "adizero-pro-4-all-white",
		"name": "Adizero Pro 4 “All White”",
		"price": 349,
		"comparePrice": 599,
		"label": null,
		"images": ["/images/chuteira3.webp"],
		"sizes": [
			{
				"size": "36",
				"available": true
			},
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": [
			"2-pares-500",
			"adizero",
			"esportivos",
			"promocoes"
		],
		"isNew": false,
		"installment12": 37.77
	},
	{
		"slug": "adizero-pro-4-red-d63re",
		"name": "Adizero Pro 4 “Red”",
		"price": 349,
		"comparePrice": 599,
		"label": null,
		"images": ["/images/chuteira4.webp"],
		"sizes": [
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": [
			"2-pares-500",
			"adizero",
			"esportivos",
			"promocoes"
		],
		"isNew": false,
		"installment12": 37.77
	},
	{
		"slug": "adizero-pro-4-navy-blue-1p4i4",
		"name": "Adizero Pro 4 “Navy Blue”",
		"price": 349,
		"comparePrice": 599,
		"label": null,
		"images": ["/images/sem-foto.svg"],
		"sizes": [
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": [
			"2-pares-500",
			"adizero",
			"esportivos",
			"promocoes"
		],
		"isNew": false,
		"installment12": 37.77
	},
	{
		"slug": "air-max-tn-voltage-purple",
		"name": "Air Max TN “Voltage Purple”",
		"price": 249.9,
		"comparePrice": null,
		"label": "2 PARES POR R$350,00",
		"images": ["/images/sem-foto.svg"],
		"sizes": [
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": [
			"2-pares-350",
			"air-max-tn",
			"nike",
			"promocoes"
		],
		"isNew": false,
		"installment12": 27.05
	},
	{
		"slug": "air-max-tn-purple-dragon",
		"name": "Air Max TN “Dragon”",
		"price": 249.9,
		"comparePrice": null,
		"label": "2 PARES POR R$350,00",
		"images": ["/images/sem-foto.svg"],
		"sizes": [
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": [
			"2-pares-350",
			"air-max-tn",
			"nike",
			"promocoes"
		],
		"isNew": false,
		"installment12": 27.05
	},
	{
		"slug": "air-max-tn-deadpool",
		"name": "Air Max TN “Deadpool”",
		"price": 249.9,
		"comparePrice": null,
		"label": "2 PARES POR R$350,00",
		"images": ["/images/sem-foto.svg"],
		"sizes": [
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": [
			"2-pares-350",
			"air-max-tn",
			"nike",
			"promocoes"
		],
		"isNew": false,
		"installment12": 27.05
	},
	{
		"slug": "air-max-tn-paris",
		"name": "Air Max TN “PSG”",
		"price": 249.9,
		"comparePrice": null,
		"label": "2 PARES POR R$350,00",
		"images": ["/images/sem-foto.svg"],
		"sizes": [
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": [
			"2-pares-350",
			"air-max-tn",
			"nike",
			"promocoes"
		],
		"isNew": false,
		"installment12": 27.05
	},
	{
		"slug": "air-max-tn-purple-dragon-xwoqm",
		"name": "Air Max TN “Purple Dragon”",
		"price": 249.9,
		"comparePrice": null,
		"label": "2 PARES POR R$350,00",
		"images": ["/images/sem-foto.svg"],
		"sizes": [
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": [
			"2-pares-350",
			"air-max-tn",
			"nike",
			"promocoes"
		],
		"isNew": false,
		"installment12": 27.05
	},
	{
		"slug": "air-max-tn-killer-whale",
		"name": "Air Max TN “Killer Whale”",
		"price": 249.9,
		"comparePrice": null,
		"label": "2 PARES POR R$350,00",
		"images": ["/images/sem-foto.svg"],
		"sizes": [
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": [
			"2-pares-350",
			"air-max-tn",
			"nike",
			"promocoes"
		],
		"isNew": false,
		"installment12": 27.05
	},
	{
		"slug": "air-max-tn-black-white",
		"name": "Air Max TN “Black/White”",
		"price": 249.9,
		"comparePrice": null,
		"label": "2 PARES POR R$350,00",
		"images": ["/images/sem-foto.svg"],
		"sizes": [
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": [
			"2-pares-350",
			"air-max-tn",
			"nike",
			"promocoes"
		],
		"isNew": false,
		"installment12": 27.05
	},
	{
		"slug": "air-max-tn-black-metalic",
		"name": "Air Max TN “Black Metallic Silver”",
		"price": 249.9,
		"comparePrice": null,
		"label": "2 PARES POR R$350,00",
		"images": ["/images/sem-foto.svg"],
		"sizes": [
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": [
			"2-pares-350",
			"air-max-tn",
			"nike",
			"promocoes"
		],
		"isNew": false,
		"installment12": 27.05
	},
	{
		"slug": "air-max-tn-barcelona",
		"name": "Air Max TN “Barcelona”",
		"price": 249.9,
		"comparePrice": null,
		"label": "2 PARES POR R$350,00",
		"images": ["/images/sem-foto.svg"],
		"sizes": [
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": [
			"2-pares-350",
			"air-max-tn",
			"nike",
			"promocoes"
		],
		"isNew": false,
		"installment12": 27.05
	},
	{
		"slug": "air-max-tn-balatic-blue",
		"name": "Air Max TN “Baltic Blue”",
		"price": 249.9,
		"comparePrice": null,
		"label": "2 PARES POR R$350,00",
		"images": ["/images/sem-foto.svg"],
		"sizes": [
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": [
			"2-pares-350",
			"air-max-tn",
			"nike",
			"promocoes"
		],
		"isNew": false,
		"installment12": 27.05
	},
	{
		"slug": "air-max-tn-firecracker",
		"name": "Air Max TN “University Blue Light”",
		"price": 249.9,
		"comparePrice": null,
		"label": "2 PARES POR R$350,00",
		"images": ["/images/sem-foto.svg"],
		"sizes": [
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": [
			"2-pares-350",
			"air-max-tn",
			"nike",
			"promocoes"
		],
		"isNew": false,
		"installment12": 27.05
	},
	{
		"slug": "air-max-tn-black",
		"name": "Air Max TN “All Black”",
		"price": 249.9,
		"comparePrice": null,
		"label": "2 PARES POR R$350,00",
		"images": ["/images/sem-foto.svg"],
		"sizes": [
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": [
			"2-pares-350",
			"air-max-tn",
			"nike",
			"promocoes"
		],
		"isNew": false,
		"installment12": 27.05
	},
	{
		"slug": "air-max-dn8-gray-and-black",
		"name": "Air Max DN8 “Gray and Black”",
		"price": 249.9,
		"comparePrice": null,
		"label": "2 PARES POR R$400",
		"images": ["/images/sem-foto.svg"],
		"sizes": [
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": [
			"2-pares-400",
			"air-max-dn",
			"air-max-dn8",
			"nike",
			"promocoes"
		],
		"isNew": false,
		"installment12": 27.05
	},
	{
		"slug": "air-max-dn8-white-yellow",
		"name": "Air Max DN8 “White & Yellow”",
		"price": 249.9,
		"comparePrice": null,
		"label": "2 PARES POR R$400",
		"images": ["/images/sem-foto.svg"],
		"sizes": [
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": [
			"2-pares-400",
			"air-max-dn",
			"air-max-dn8",
			"nike",
			"promocoes"
		],
		"isNew": false,
		"installment12": 27.05
	},
	{
		"slug": "air-max-dn8-bege",
		"name": "Air Max DN8 “Bege/Preto”",
		"price": 249.9,
		"comparePrice": null,
		"label": "2 PARES POR R$400",
		"images": ["/images/sem-foto.svg"],
		"sizes": [
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": [
			"2-pares-400",
			"air-max-dn",
			"air-max-dn8",
			"nike",
			"promocoes"
		],
		"isNew": false,
		"installment12": 27.05
	},
	{
		"slug": "air-max-dn8-all-white",
		"name": "Air Max Dn8 “All White”",
		"price": 249.9,
		"comparePrice": null,
		"label": "2 PARES POR R$400",
		"images": ["/images/sem-foto.svg"],
		"sizes": [
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": [
			"2-pares-400",
			"air-max-dn",
			"air-max-dn8",
			"nike",
			"promocoes"
		],
		"isNew": false,
		"installment12": 27.05
	},
	{
		"slug": "air-max-dn8-black-pink",
		"name": "Air Max DN8 “Black Pink”",
		"price": 249.9,
		"comparePrice": null,
		"label": "2 PARES POR R$400",
		"images": ["/images/sem-foto.svg"],
		"sizes": [
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": [
			"2-pares-400",
			"air-max-dn",
			"air-max-dn8",
			"nike",
			"promocoes"
		],
		"isNew": false,
		"installment12": 27.05
	},
	{
		"slug": "air-max-dn8-pink-7vnyj",
		"name": "Air Max DN8 “Hyper Pink”",
		"price": 249.9,
		"comparePrice": null,
		"label": "2 PARES POR R$400",
		"images": ["/images/sem-foto.svg"],
		"sizes": [
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": [
			"2-pares-400",
			"air-max-dn",
			"air-max-dn8",
			"nike",
			"promocoes"
		],
		"isNew": false,
		"installment12": 27.05
	},
	{
		"slug": "air-max-dn8-lead-and-red",
		"name": "Air Max DN8 “Black Gym Red”",
		"price": 249.9,
		"comparePrice": null,
		"label": "2 PARES POR R$400",
		"images": ["/images/sem-foto.svg"],
		"sizes": [
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": [
			"2-pares-400",
			"air-max-dn",
			"air-max-dn8",
			"nike",
			"promocoes"
		],
		"isNew": false,
		"installment12": 27.05
	},
	{
		"slug": "air-max-dn8-black-and-gray",
		"name": "Air Max DN8 “All Black”",
		"price": 249.9,
		"comparePrice": null,
		"label": "2 PARES POR R$400",
		"images": ["/images/sem-foto.svg"],
		"sizes": [
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": [
			"2-pares-400",
			"air-max-dn",
			"air-max-dn8",
			"nike",
			"promocoes"
		],
		"isNew": false,
		"installment12": 27.05
	},
	{
		"slug": "air-max-dn8-silver",
		"name": "Air Max DN8 “Wolf Grey”",
		"price": 249.9,
		"comparePrice": null,
		"label": "2 PARES POR R$400",
		"images": ["/images/sem-foto.svg"],
		"sizes": [
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": [
			"2-pares-400",
			"air-max-dn",
			"air-max-dn8",
			"nike",
			"promocoes"
		],
		"isNew": false,
		"installment12": 27.05
	},
	{
		"slug": "air-max-dn8-red",
		"name": "Air Max DN8 “Black Bright Crimson”",
		"price": 249.9,
		"comparePrice": null,
		"label": "2 PARES POR R$400",
		"images": ["/images/sem-foto.svg"],
		"sizes": [
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": [
			"2-pares-400",
			"air-max-dn",
			"air-max-dn8",
			"nike",
			"promocoes"
		],
		"isNew": false,
		"installment12": 27.05
	},
	{
		"slug": "air-max-dn8-blue",
		"name": "Air Max DN8 “Cobalt Tint”",
		"price": 249.9,
		"comparePrice": null,
		"label": "2 PARES POR R$400",
		"images": ["/images/sem-foto.svg"],
		"sizes": [
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": [
			"2-pares-400",
			"air-max-dn",
			"air-max-dn8",
			"nike",
			"promocoes"
		],
		"isNew": false,
		"installment12": 27.05
	},
	{
		"slug": "air-max-dn8-yellow",
		"name": "Air Max DN8 “Black Green Strike Volt”",
		"price": 249.9,
		"comparePrice": null,
		"label": "2 PARES POR R$400",
		"images": ["/images/sem-foto.svg"],
		"sizes": [
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": [
			"2-pares-400",
			"air-max-dn",
			"air-max-dn8",
			"nike",
			"promocoes"
		],
		"isNew": false,
		"installment12": 27.05
	},
	{
		"slug": "chuteira-airzoom-gripknit-1wxxz",
		"name": "Chuteira Airzoom GRIPKNIT",
		"price": 249,
		"comparePrice": null,
		"label": null,
		"images": ["/images/sem-foto.svg"],
		"sizes": [
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": ["chuteiras", "mercurial"],
		"isNew": false,
		"installment12": 26.95
	},
	{
		"slug": "chuteira-mercurial-gripknit-1qd22",
		"name": "Chuteira Mercurial GRIPKNIT",
		"price": 249,
		"comparePrice": null,
		"label": null,
		"images": ["/images/sem-foto.svg"],
		"sizes": [
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": ["chuteiras", "mercurial"],
		"isNew": false,
		"installment12": 26.95
	},
	{
		"slug": "chuteira-society-ebexe",
		"name": "Mercurial Vapor 16",
		"price": 329,
		"comparePrice": null,
		"label": null,
		"images": ["/images/mercurial-vapor-16.webp"],
		"sizes": [
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": ["chuteiras"],
		"isNew": false,
		"installment12": 35.61
	},
	{
		"slug": "chuteira-vapor-atomknit-1i4ay",
		"name": "Chuteira Vapor FLYWEAVE ULTRA",
		"price": 329,
		"comparePrice": null,
		"label": null,
		"images": ["/images/sem-foto.svg"],
		"sizes": [
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": ["chuteiras", "mercurial"],
		"isNew": false,
		"installment12": 35.61
	},
	{
		"slug": "chuteira-airzoom-gripknit-1yjl2",
		"name": "Chuteira Airzoom GRIPKNIT",
		"price": 249,
		"comparePrice": null,
		"label": null,
		"images": ["/images/sem-foto.svg"],
		"sizes": [
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": ["chuteiras", "mercurial"],
		"isNew": false,
		"installment12": 26.95
	},
	{
		"slug": "adidas-f50-5o8lh",
		"name": "Adidas F50",
		"price": 250,
		"comparePrice": null,
		"label": null,
		"images": ["/images/sem-foto.svg"],
		"sizes": [{
			"size": "38",
			"available": true
		}],
		"categories": ["chuteiras"],
		"isNew": false,
		"installment12": 27.06
	},
	{
		"slug": "chuteira-airzoom-gripknit-xq7ww",
		"name": "Chuteira Airzoom GRIPKNIT",
		"price": 249,
		"comparePrice": null,
		"label": null,
		"images": ["/images/sem-foto.svg"],
		"sizes": [
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": ["chuteiras", "mercurial"],
		"isNew": false,
		"installment12": 26.95
	},
	{
		"slug": "chuteira-vapor-flyweave-ultra-168ny",
		"name": "Chuteira Vapor FLYWEAVE ULTRA",
		"price": 329,
		"comparePrice": null,
		"label": null,
		"images": ["/images/sem-foto.svg"],
		"sizes": [
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": ["chuteiras", "mercurial"],
		"isNew": false,
		"installment12": 35.61
	},
	{
		"slug": "chuteira-vapor-atomknit-n5u8l",
		"name": "Chuteira Vapor ATOMKNIT",
		"price": 329,
		"comparePrice": null,
		"label": null,
		"images": ["/images/sem-foto.svg"],
		"sizes": [
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": ["chuteiras", "mercurial"],
		"isNew": false,
		"installment12": 35.61
	},
	{
		"slug": "new-balance-530-1solc",
		"name": "New Balance 530",
		"price": 279,
		"comparePrice": null,
		"label": null,
		"images": ["/images/sem-foto.svg"],
		"sizes": [
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			},
			{
				"size": "38",
				"available": true
			}
		],
		"categories": ["530", "new-balance"],
		"isNew": true,
		"installment12": 30.2
	},
	{
		"slug": "chuteira-phantom-moai5",
		"name": "Chuteira Phantom",
		"price": 299,
		"comparePrice": null,
		"label": null,
		"images": ["/images/sem-foto.svg"],
		"sizes": [
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": ["chuteiras", "nike"],
		"isNew": true,
		"installment12": 32.36
	},
	{
		"slug": "chuteira-phantom-11455",
		"name": "Chuteira Phantom",
		"price": 299,
		"comparePrice": null,
		"label": null,
		"images": ["/images/sem-foto.svg"],
		"sizes": [
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": ["chuteiras", "nike"],
		"isNew": true,
		"installment12": 32.36
	},
	{
		"slug": "chuteira-phantom-p6qlz",
		"name": "Chuteira Phantom",
		"price": 299,
		"comparePrice": null,
		"label": null,
		"images": ["/images/sem-foto.svg"],
		"sizes": [
			{
				"size": "39",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": ["chuteiras", "nike"],
		"isNew": true,
		"installment12": 32.36
	},
	{
		"slug": "chuteira-phantom-ae2js",
		"name": "Chuteira Phantom",
		"price": 299,
		"comparePrice": null,
		"label": null,
		"images": ["/images/sem-foto.svg"],
		"sizes": [
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": ["chuteiras", "nike"],
		"isNew": true,
		"installment12": 32.36
	},
	{
		"slug": "on-cloud-tcphase-1mxym",
		"name": "On Cloud TcPhase",
		"price": 279,
		"comparePrice": null,
		"label": null,
		"images": ["/images/sem-foto.svg"],
		"sizes": [
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": ["esportivos", "on-cloud"],
		"isNew": true,
		"installment12": 30.2
	},
	{
		"slug": "on-cloud-tcphase-7ssem",
		"name": "On Cloud TcPhase",
		"price": 279,
		"comparePrice": null,
		"label": null,
		"images": ["/images/sem-foto.svg"],
		"sizes": [
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": ["esportivos", "on-cloud"],
		"isNew": true,
		"installment12": 30.2
	},
	{
		"slug": "on-cloud-tcphase-tebc7",
		"name": "On Cloud TcPhase",
		"price": 279,
		"comparePrice": null,
		"label": null,
		"images": ["/images/sem-foto.svg"],
		"sizes": [
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": ["esportivos", "on-cloud"],
		"isNew": true,
		"installment12": 30.2
	},
	{
		"slug": "on-cloud-tcphase-roerg",
		"name": "On Cloud TcPhase",
		"price": 279,
		"comparePrice": null,
		"label": null,
		"images": ["/images/sem-foto.svg"],
		"sizes": [
			{
				"size": "34",
				"available": true
			},
			{
				"size": "35",
				"available": true
			},
			{
				"size": "36",
				"available": true
			},
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			}
		],
		"categories": ["esportivos", "on-cloud"],
		"isNew": true,
		"installment12": 30.2
	},
	{
		"slug": "on-cloud-tcphase-ycpvh",
		"name": "On Cloud TcPhase",
		"price": 279,
		"comparePrice": null,
		"label": null,
		"images": ["/images/sem-foto.svg"],
		"sizes": [
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			}
		],
		"categories": ["esportivos", "on-cloud"],
		"isNew": true,
		"installment12": 30.2
	},
	{
		"slug": "on-cloud-tcphase-tlbhr",
		"name": "On Cloud TcPhase",
		"price": 279,
		"comparePrice": null,
		"label": null,
		"images": ["/images/sem-foto.svg"],
		"sizes": [
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": ["esportivos", "on-cloud"],
		"isNew": true,
		"installment12": 30.2
	},
	{
		"slug": "on-cloud-tcphase-y9nh0",
		"name": "On Cloud TcPhase",
		"price": 279,
		"comparePrice": null,
		"label": null,
		"images": ["/images/sem-foto.svg"],
		"sizes": [
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": ["esportivos", "on-cloud"],
		"isNew": true,
		"installment12": 30.2
	},
	{
		"slug": "on-cloud-tcphase-188no",
		"name": "On Cloud TcPhase",
		"price": 279,
		"comparePrice": null,
		"label": null,
		"images": ["/images/sem-foto.svg"],
		"sizes": [
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": ["esportivos", "on-cloud"],
		"isNew": true,
		"installment12": 30.2
	},
	{
		"slug": "airmax-tn-1ayt4",
		"name": "Air Max TN “Crimson Tint”",
		"price": 249.9,
		"comparePrice": null,
		"label": "2 PARES POR R$350,00",
		"images": ["/images/sem-foto.svg"],
		"sizes": [
			{
				"size": "34",
				"available": true
			},
			{
				"size": "35",
				"available": true
			},
			{
				"size": "36",
				"available": true
			},
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			}
		],
		"categories": [
			"2-pares-350",
			"air-max-tn",
			"nike",
			"promocoes"
		],
		"isNew": true,
		"installment12": 27.05
	},
	{
		"slug": "airmax-tn-kyivz",
		"name": "Air Max TN “White/Pink”",
		"price": 249.9,
		"comparePrice": null,
		"label": "2 PARES POR R$350,00",
		"images": ["/images/sem-foto.svg"],
		"sizes": [
			{
				"size": "34",
				"available": true
			},
			{
				"size": "35",
				"available": true
			},
			{
				"size": "36",
				"available": true
			},
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			}
		],
		"categories": [
			"2-pares-350",
			"air-max-tn",
			"nike",
			"promocoes"
		],
		"isNew": true,
		"installment12": 27.05
	},
	{
		"slug": "airmax-tn-1j7nt",
		"name": "Air Max TN “White Pink”",
		"price": 249.9,
		"comparePrice": null,
		"label": "2 PARES POR R$350,00",
		"images": ["/images/sem-foto.svg"],
		"sizes": [
			{
				"size": "34",
				"available": true
			},
			{
				"size": "35",
				"available": true
			},
			{
				"size": "36",
				"available": true
			},
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			}
		],
		"categories": [
			"2-pares-350",
			"air-max-tn",
			"nike",
			"promocoes"
		],
		"isNew": true,
		"installment12": 27.05
	},
	{
		"slug": "airmax-tn-ojfdt",
		"name": "Air Max TN “Branco/Preto”",
		"price": 249.9,
		"comparePrice": null,
		"label": "2 PARES POR R$350,00",
		"images": ["/images/sem-foto.svg"],
		"sizes": [
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": [
			"2-pares-350",
			"air-max-tn",
			"nike",
			"promocoes"
		],
		"isNew": true,
		"installment12": 27.05
	},
	{
		"slug": "airmax-tn-1c667",
		"name": "Air Max TN “Persian Violet”",
		"price": 249.9,
		"comparePrice": null,
		"label": "2 PARES POR R$350,00",
		"images": ["/images/sem-foto.svg"],
		"sizes": [
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": [
			"2-pares-350",
			"air-max-tn",
			"nike",
			"promocoes"
		],
		"isNew": true,
		"installment12": 27.05
	},
	{
		"slug": "airmax-tn-jmr7j",
		"name": "Air Max TN “Running Club Deep Royal Blue”",
		"price": 249.9,
		"comparePrice": null,
		"label": "2 PARES POR R$350,00",
		"images": ["/images/sem-foto.svg"],
		"sizes": [
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": [
			"2-pares-350",
			"air-max-tn",
			"nike",
			"promocoes"
		],
		"isNew": true,
		"installment12": 27.05
	},
	{
		"slug": "airmax-tn-yoxae",
		"name": "Air Max TN “Pine Green”",
		"price": 249.9,
		"comparePrice": null,
		"label": "2 PARES POR R$350,00",
		"images": ["/images/sem-foto.svg"],
		"sizes": [
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": [
			"2-pares-350",
			"air-max-tn",
			"nike",
			"promocoes"
		],
		"isNew": true,
		"installment12": 27.05
	},
	{
		"slug": "new-balance-530-1o1xr",
		"name": "New Balance 530",
		"price": 279,
		"comparePrice": null,
		"label": null,
		"images": ["/images/sem-foto.svg"],
		"sizes": [
			{
				"size": "35",
				"available": true
			},
			{
				"size": "36",
				"available": true
			},
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "34",
				"available": true
			}
		],
		"categories": ["530", "new-balance"],
		"isNew": true,
		"installment12": 30.2
	},
	{
		"slug": "new-balance-530-fl4e7",
		"name": "New Balance 530",
		"price": 279,
		"comparePrice": null,
		"label": null,
		"images": ["/images/sem-foto.svg"],
		"sizes": [
			{
				"size": "35",
				"available": true
			},
			{
				"size": "36",
				"available": true
			},
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			}
		],
		"categories": ["530", "new-balance"],
		"isNew": true,
		"installment12": 30.2
	},
	{
		"slug": "new-balance-530-186x7",
		"name": "New Balance 530",
		"price": 279,
		"comparePrice": null,
		"label": null,
		"images": ["/images/sem-foto.svg"],
		"sizes": [
			{
				"size": "35",
				"available": true
			},
			{
				"size": "36",
				"available": true
			},
			{
				"size": "37",
				"available": true
			},
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			}
		],
		"categories": ["530", "new-balance"],
		"isNew": true,
		"installment12": 30.2
	},
	{
		"slug": "adizero-prime-x3-610vb",
		"name": "Adizero Prime x3",
		"price": 399,
		"comparePrice": null,
		"label": null,
		"images": ["/images/sem-foto.svg"],
		"sizes": [
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": ["adizero-prime-x3", "esportivos"],
		"isNew": false,
		"installment12": 43.19
	},
	{
		"slug": "adizero-prime-x3-12dmo",
		"name": "Adizero Prime x3",
		"price": 399,
		"comparePrice": null,
		"label": null,
		"images": ["/images/sem-foto.svg"],
		"sizes": [
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": ["adizero-prime-x3", "esportivos"],
		"isNew": false,
		"installment12": 43.19
	},
	{
		"slug": "adizero-prime-x3-1l95l",
		"name": "Adizero Prime x3",
		"price": 399,
		"comparePrice": null,
		"label": null,
		"images": ["/images/sem-foto.svg"],
		"sizes": [
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": ["adizero-prime-x3", "esportivos"],
		"isNew": false,
		"installment12": 43.19
	},
	{
		"slug": "tenis-esportivo-nike-air-vomero-ptpt4",
		"name": "Tênis esportivo Nike Air Vomero",
		"price": 379,
		"comparePrice": null,
		"label": null,
		"images": ["/images/sem-foto.svg"],
		"sizes": [
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": [
			"esportivos",
			"nike",
			"vomero"
		],
		"isNew": false,
		"installment12": 41.02
	},
	{
		"slug": "tenis-esportivo-nike-air-vomero-k8bsb",
		"name": "Tênis esportivo Nike Air Vomero",
		"price": 379,
		"comparePrice": null,
		"label": null,
		"images": ["/images/sem-foto.svg"],
		"sizes": [
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": [
			"esportivos",
			"nike",
			"vomero"
		],
		"isNew": false,
		"installment12": 41.02
	},
	{
		"slug": "tenis-esportivo-nike-air-vomero-1i1dy",
		"name": "Tênis esportivo Nike Air Vomero",
		"price": 379,
		"comparePrice": null,
		"label": null,
		"images": ["/images/sem-foto.svg"],
		"sizes": [
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": [
			"esportivos",
			"nike",
			"vomero"
		],
		"isNew": false,
		"installment12": 41.02
	},
	{
		"slug": "tenis-esportivo-nike-air-vomero-xynvf",
		"name": "Tênis esportivo Nike Air Vomero",
		"price": 379,
		"comparePrice": null,
		"label": null,
		"images": ["/images/sem-foto.svg"],
		"sizes": [
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": [
			"esportivos",
			"nike",
			"vomero"
		],
		"isNew": false,
		"installment12": 41.02
	},
	{
		"slug": "tenis-esportivo-nike-air-vomero-rehsd",
		"name": "Tênis esportivo Nike Air Vomero",
		"price": 379,
		"comparePrice": null,
		"label": null,
		"images": ["/images/sem-foto.svg"],
		"sizes": [
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": [
			"esportivos",
			"nike",
			"vomero"
		],
		"isNew": false,
		"installment12": 41.02
	},
	{
		"slug": "tenis-esportivo-nike-air-vomero-1xrti",
		"name": "Tênis esportivo Nike Air Vomero",
		"price": 379,
		"comparePrice": null,
		"label": null,
		"images": ["/images/sem-foto.svg"],
		"sizes": [
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": [
			"esportivos",
			"nike",
			"vomero"
		],
		"isNew": false,
		"installment12": 41.02
	},
	{
		"slug": "adidas-hyperboost-grafite-1cc32",
		"name": "Adidas Hyperboost “Grafite”",
		"price": 399,
		"comparePrice": null,
		"label": null,
		"images": ["/images/sem-foto.svg"],
		"sizes": [
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": ["adidas-hyperboost", "esportivos"],
		"isNew": false,
		"installment12": 43.19
	},
	{
		"slug": "adidas-hyperboost-rt1z7",
		"name": "Adidas Hyperboost “Branco/Vermelho”",
		"price": 399,
		"comparePrice": null,
		"label": null,
		"images": ["/images/sem-foto.svg"],
		"sizes": [
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": ["adidas-hyperboost", "esportivos"],
		"isNew": false,
		"installment12": 43.19
	},
	{
		"slug": "adizero-prime-x3-1jjvi",
		"name": "Adizero Prime x3",
		"price": 399,
		"comparePrice": null,
		"label": null,
		"images": ["/images/sem-foto.svg"],
		"sizes": [
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": ["adizero-prime-x3", "esportivos"],
		"isNew": false,
		"installment12": 43.19
	},
	{
		"slug": "adizero-prime-x3-1pbfz",
		"name": "Adizero Prime x3",
		"price": 399,
		"comparePrice": null,
		"label": null,
		"images": ["/images/sem-foto.svg"],
		"sizes": [
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": ["adizero-prime-x3", "esportivos"],
		"isNew": false,
		"installment12": 43.19
	},
	{
		"slug": "adizero-prime-x3-qb8f8",
		"name": "Adizero Prime x3",
		"price": 399,
		"comparePrice": null,
		"label": null,
		"images": ["/images/sem-foto.svg"],
		"sizes": [
			{
				"size": "38",
				"available": true
			},
			{
				"size": "39",
				"available": true
			},
			{
				"size": "40",
				"available": true
			},
			{
				"size": "41",
				"available": true
			},
			{
				"size": "42",
				"available": true
			},
			{
				"size": "43",
				"available": true
			}
		],
		"categories": ["adizero-prime-x3", "esportivos"],
		"isNew": false,
		"installment12": 43.19
	}
];
const isChuteira = (p) => p.categories.includes("chuteiras") || /chuteira/i.test(p.name);
const isOldTn = (p) => p.categories.includes("air-max-tn");
const hasPhoto = (p) => !p.images[0]?.includes("sem-foto");
const isPendingFutsal = (p) => /-fs\d+$/.test(p.slug);
const products = aplicarAjustes([
	...painel,
	...baseProducts.filter((p) => !isChuteira(p) && !isOldTn(p)),
	...chuteiras,
	...tenis.map((p) => ({
		...p,
		categories: [...p.categories, "tenis"]
	}))
].filter(hasPhoto).filter((p) => !isPendingFutsal(p)));
const slugsOf = (tipo, limit = 12) => aplicarAjustes([
	...painel,
	...chuteiras,
	...tenis
]).filter((p) => !isPendingFutsal(p)).filter((p) => p.categories.includes(tipo)).slice(0, limit).map((p) => p.slug);
slugsOf("chuteira-campo", 13).filter((s) => s !== "puma-future-neymar-laranja-campo").slice(0, 12), slugsOf("chuteira-society"), slugsOf("chuteira-futsal"), slugsOf("air-max-tn", 15), slugsOf("mizuno");
new Map(products.map((p) => [p.slug, p]));
//#endregion
//#region server/_lib.ts
const e = (k) => (process.env[k] ?? "").trim();
const num = (k, fallback) => {
	const n = Number(process.env[k]);
	return Number.isFinite(n) && n > 0 ? n : fallback;
};
const env = {
	mpToken: e("MP_ACCESS_TOKEN"),
	mpWebhookSecret: e("MP_WEBHOOK_SECRET"),
	sfToken: e("SUPERFRETE_TOKEN"),
	sfApi: e("SUPERFRETE_SANDBOX") === "true" ? "https://sandbox.superfrete.com" : "https://api.superfrete.com",
	originCep: e("SUPERFRETE_CEP_ORIGEM").replace(/\D/g, ""),
	siteUrl: (e("SITE_URL") || "https://breck-importsv2.vercel.app").replace(/\/$/, ""),
	storeEmail: e("LOJA_EMAIL") || "contato@breckimports.com.br",
	/** Peso de um par já na caixa, em kg. SUPOSIÇÃO: 1 kg até o dono pesar a caixa */
	kgPerPair: num("SUPERFRETE_PESO_PAR_KG", 1),
	/** Pagar a etiqueta com o saldo da SuperFrete logo depois de criar o envio (desligado por padrão) */
	sfAutoPay: e("SUPERFRETE_AUTO_PAY") === "true",
	/** Freio de mão: acima disso a etiqueta fica no carrinho para o dono pagar no painel */
	sfAutoPayMax: num("SUPERFRETE_AUTO_PAY_MAX", 80),
	/** true = declaração de conteúdo; false exigiria nota fiscal, que a loja ainda não emite pela API */
	sfNonCommercial: e("SUPERFRETE_NAO_COMERCIAL") !== "false",
	sender: {
		name: e("SUPERFRETE_REMETENTE_NOME"),
		address: e("SUPERFRETE_REMETENTE_ENDERECO"),
		number: e("SUPERFRETE_REMETENTE_NUMERO"),
		complement: e("SUPERFRETE_REMETENTE_COMPLEMENTO"),
		district: e("SUPERFRETE_REMETENTE_BAIRRO"),
		city: e("SUPERFRETE_REMETENTE_CIDADE"),
		state_abbr: e("SUPERFRETE_REMETENTE_UF").toUpperCase(),
		document: e("SUPERFRETE_REMETENTE_DOCUMENTO").replace(/\D/g, "")
	},
	redisUrl: (e("KV_REST_API_URL") || e("UPSTASH_REDIS_REST_URL")).replace(/\/$/, ""),
	redisToken: e("KV_REST_API_TOKEN") || e("UPSTASH_REDIS_REST_TOKEN")
};
/** Caixa de um par: 15 (altura) x 20 (largura) x 30 (comprimento) cm. Pares a mais empilham na altura. */
const BOX = {
	height: 15,
	width: 20,
	length: 30
};
Math.floor((200 - BOX.width - BOX.length) / BOX.height);
async function superfrete(path, body) {
	const res = await fetch(`${env.sfApi}${path}`, {
		method: body === void 0 ? "GET" : "POST",
		headers: {
			Authorization: `Bearer ${env.sfToken}`,
			"Content-Type": "application/json",
			Accept: "application/json",
			"User-Agent": `Breck Imports (${env.storeEmail})`
		},
		body: body === void 0 ? void 0 : JSON.stringify(body)
	});
	const data = await res.json().catch(() => null);
	if (!res.ok) throw new Error(`SuperFrete ${res.status}: ${JSON.stringify(data)}`);
	return data;
}
const shippingReady = () => Boolean(env.sfToken && env.originCep);
async function mercadoPago(path, init = {}) {
	const res = await fetch(`https://api.mercadopago.com${path}`, {
		...init,
		headers: {
			Authorization: `Bearer ${env.mpToken}`,
			"Content-Type": "application/json",
			...init.headers
		}
	});
	const data = await res.json().catch(() => null);
	if (!res.ok) throw new Error(`Mercado Pago ${res.status}: ${JSON.stringify(data)}`);
	return data;
}
const dbReady = () => Boolean(env.redisUrl && env.redisToken);
async function redis(...command) {
	const res = await fetch(env.redisUrl, {
		method: "POST",
		headers: {
			Authorization: `Bearer ${env.redisToken}`,
			"Content-Type": "application/json"
		},
		body: JSON.stringify(command)
	});
	const data = await res.json().catch(() => null);
	if (!res.ok || !data || data.error) throw new Error(`Redis ${res.status}: ${data?.error ?? "resposta inválida"}`);
	return data.result;
}
const ORDER_TTL = 15552e3;
const orderKey = (ref) => `brk:pedido:${ref}`;
const shipmentKey = (ref) => `brk:envio:${ref}`;
const lockKey = (ref) => `brk:envio-lock:${ref}`;
function paymentFromMp(p) {
	return {
		id: String(p.id ?? ""),
		status: String(p.status ?? ""),
		statusDetail: String(p.status_detail ?? ""),
		typeId: String(p.payment_type_id ?? ""),
		methodId: String(p.payment_method_id ?? ""),
		installments: Number.isFinite(Number(p.installments)) && p.installments != null ? Number(p.installments) : null,
		approvedAt: p.date_approved ? String(p.date_approved) : null,
		updatedAt: (/* @__PURE__ */ new Date()).toISOString()
	};
}
function paymentFromMpOrder(o) {
	const tx = o.transactions?.payments?.[0] ?? {};
	return {
		id: String(o.id ?? ""),
		status: String(o.status ?? ""),
		statusDetail: String(o.status_detail ?? ""),
		typeId: String(tx.payment_method?.type ?? ""),
		methodId: String(tx.payment_method?.id ?? ""),
		installments: Number.isFinite(Number(tx.payment_method?.installments)) && tx.payment_method?.installments != null ? Number(tx.payment_method.installments) : null,
		approvedAt: o.status === "processed" ? String(o.last_updated_date ?? "") || null : null,
		updatedAt: (/* @__PURE__ */ new Date()).toISOString()
	};
}
/** Grava o estado do pagamento no pedido, preservando o TTL. Falha só vai para o log. */
async function recordPayment(reference, payment) {
	if (!dbReady() || !reference) return;
	try {
		const raw = await redis("GET", orderKey(reference));
		if (!raw) return;
		const order = JSON.parse(raw);
		const prev = order.payment;
		const approved = (s) => s === "approved" || s === "processed";
		if (prev && prev.id !== payment.id && approved(prev.status) && !approved(payment.status)) return;
		order.payment = payment;
		await redis("SET", orderKey(reference), JSON.stringify(order), "KEEPTTL");
	} catch (err) {
		console.error("Falha ao gravar status do pagamento", reference, err);
	}
}
const json = (data, status = 200) => new Response(JSON.stringify(data), {
	status,
	headers: { "Content-Type": "application/json" }
});
//#endregion
//#region server/_email.ts
const resendKey = () => (process.env.RESEND_API_KEY ?? "").trim();
const sender = () => (process.env.LOJA_EMAIL_REMETENTE ?? "").trim() || `Breck Imports <${env.storeEmail}>`;
const emailKey = (ref, kind) => `brk:email:${kind}:${ref}`;
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;",
	"'": "&#39;"
})[c]);
const brl = (n) => `R$ ${n.toFixed(2).replace(".", ",")}`;
function layout(title, intro, order, extra = "") {
	const rows = order.items.map((i) => `<tr><td style="padding:6px 0">${esc(i.name)} · Tam. ${esc(i.size)} × ${i.quantity}</td><td align="right">${brl(i.unitPrice * i.quantity)}</td></tr>`).join("");
	const c = order.customer;
	return `<!doctype html><html lang="pt-BR"><body style="margin:0;background:#0b0b0b;font-family:Arial,sans-serif;color:#f5f5f5">
<table width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:24px">
<table width="560" cellpadding="0" cellspacing="0" style="max-width:560px;background:#141414;border-radius:12px;overflow:hidden">
<tr><td style="background:#ffd400;color:#0b0b0b;padding:16px 24px;font-weight:bold;font-size:18px">BRECK IMPORTS</td></tr>
<tr><td style="padding:24px"><h1 style="margin:0 0 12px;font-size:22px;color:#ffd400">${esc(title)}</h1>
<p style="margin:0 0 16px;line-height:1.5">${intro}</p>
<p style="margin:0 0 16px">Pedido <strong>${esc(order.reference)}</strong></p>${extra}
<table width="100%" style="border-top:1px solid #333;border-bottom:1px solid #333;margin:8px 0;color:#f5f5f5">${rows}
<tr><td style="padding:6px 0">Frete (${esc(order.shipping.name)})</td><td align="right">${order.shipping.price ? brl(order.shipping.price) : "a combinar"}</td></tr>
<tr><td style="padding:6px 0"><strong>Total</strong></td><td align="right"><strong>${brl(order.total)}</strong></td></tr></table>
<p style="margin:16px 0 0;color:#bbb;font-size:13px;line-height:1.5">Entrega: ${esc(c.street)}, ${esc(c.number)}${c.complement ? " " + esc(c.complement) : ""} · ${esc(c.district)} · ${esc(c.city)}/${esc(c.state)} · CEP ${esc(c.cep)}</p>
<p style="margin:16px 0 0;color:#bbb;font-size:13px">Dúvidas? Responda este e-mail ou fale com a gente pelo WhatsApp: ${esc(env.siteUrl)}</p>
</td></tr></table></td></tr></table></body></html>`;
}
function renderEmail(kind, order, tracking) {
	const first = esc(order.customer.name.split(" ")[0]);
	if (kind === "confirmado") return {
		subject: `Pedido ${order.reference} confirmado`,
		html: layout("Pagamento aprovado!", `Oi, ${first}! Recebemos seu pagamento e já estamos separando seu pedido. Avisamos por aqui quando ele for enviado.`, order)
	};
	const link = tracking ? `https://www.linkcorreios.com.br/?id=${encodeURIComponent(tracking)}` : "";
	return {
		subject: `Seu pedido ${order.reference} foi enviado`,
		html: layout("Seu pedido foi enviado", `Oi, ${first}! Seu pedido saiu para entrega.`, order, tracking ? `<p style="margin:0 0 16px">Código de rastreio: <strong style="color:#ffd400">${esc(tracking)}</strong><br><a href="${link}" style="color:#ffd400">Acompanhar entrega</a></p>` : "")
	};
}
/** Envia no máximo uma vez por pedido+tipo. Nunca lança: e-mail não pode derrubar o webhook. */
async function sendOrderEmail(kind, order, tracking) {
	const key = emailKey(order.reference, kind);
	try {
		if (dbReady()) {
			if (await redis("SET", key, (/* @__PURE__ */ new Date()).toISOString(), "NX", "EX", 15552e3) !== "OK") return "duplicate";
		}
		const { subject, html } = renderEmail(kind, order, tracking);
		if (!resendKey()) {
			console.log("E-mail não enviado (RESEND_API_KEY ausente)", kind, order.reference);
			return "skipped";
		}
		const res = await fetch("https://api.resend.com/emails", {
			method: "POST",
			headers: {
				Authorization: `Bearer ${resendKey()}`,
				"Content-Type": "application/json",
				"Idempotency-Key": key
			},
			body: JSON.stringify({
				from: sender(),
				to: [order.customer.email],
				reply_to: env.storeEmail,
				subject,
				html
			})
		});
		if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text().catch(() => "")}`);
		console.log("E-mail enviado", kind, order.reference);
		return "sent";
	} catch (err) {
		console.error("Falha ao enviar e-mail", kind, order.reference, err);
		if (dbReady()) await redis("DEL", key).catch(() => {});
		return "failed";
	}
}
//#endregion
//#region server/mp-webhook.ts
/**
* Confere o header x-signature ("ts=...,v1=...") com a chave secreta do webhook.
* Manifesto conforme a doc de webhooks do Mercado Pago: "id:{data.id};request-id:{x-request-id};ts:{ts};"
*/
function validSignature(req, dataId) {
	if (!env.mpWebhookSecret) {
		console.error("Webhook do MP recusado: MP_WEBHOOK_SECRET não configurado");
		return false;
	}
	const header = req.headers.get("x-signature") ?? "";
	const parts = Object.fromEntries(header.split(",").map((p) => p.trim().split("=")));
	if (!parts.ts || !parts.v1) return false;
	const requestId = req.headers.get("x-request-id") ?? "";
	const manifest = `id:${dataId.toLowerCase()};request-id:${requestId};ts:${parts.ts};`;
	const expected = createHmac("sha256", env.mpWebhookSecret).update(manifest).digest("hex");
	const a = Buffer.from(expected), b = Buffer.from(parts.v1);
	return a.length === b.length && timingSafeEqual(a, b);
}
const LOCK_TTL = 120;
const missingSender = () => [
	"name",
	"address",
	"district",
	"city",
	"state_abbr"
].filter((k) => !env.sender[k]);
/** Corpo do POST /api/v0/cart da SuperFrete a partir do pedido gravado */
function cartBody(o) {
	const c = o.customer;
	const s = env.sender;
	return {
		from: {
			name: s.name,
			address: s.address,
			...s.number && { number: s.number },
			...s.complement && { complement: s.complement },
			district: s.district,
			city: s.city,
			state_abbr: s.state_abbr,
			postal_code: env.originCep,
			...s.document && { document: s.document }
		},
		to: {
			name: c.name,
			address: c.street,
			number: c.number,
			...c.complement && { complement: c.complement },
			district: c.district,
			city: c.city,
			state_abbr: c.state.toUpperCase(),
			postal_code: c.cep.replace(/\D/g, ""),
			document: c.cpf.replace(/\D/g, ""),
			email: c.email,
			...c.phone.replace(/\D/g, "").length === 11 && { phone: c.phone.replace(/\D/g, "") }
		},
		service: o.shipping.id,
		products: o.items.map((i) => ({
			name: `${i.name} - Tam. ${i.size}`,
			quantity: String(i.quantity),
			unitary_value: i.unitPrice.toFixed(2)
		})),
		volumes: o.package,
		options: {
			insurance_value: o.subtotal,
			receipt: false,
			own_hand: false,
			non_commercial: env.sfNonCommercial,
			tags: [{
				tag: o.reference,
				url: env.siteUrl
			}]
		},
		platform: "Breck Imports"
	};
}
/** Cria (uma vez) e, se permitido, paga a etiqueta. Lança erro quando vale o Mercado Pago tentar de novo. */
async function ensureShipment(reference, opts = {}) {
	if (!dbReady()) return { skipped: "banco de pedidos não configurado" };
	if (!shippingReady()) return { skipped: "SuperFrete não configurada" };
	const raw = await redis("GET", orderKey(reference));
	if (!raw) return { skipped: "pedido não encontrado no banco" };
	const order = JSON.parse(raw);
	if (!order.package || order.shipping.id === 0) return { skipped: "frete a combinar" };
	const missing = missingSender();
	if (missing.length) return { skipped: `remetente incompleto: ${missing.join(", ")}` };
	let shipment = JSON.parse(await redis("GET", shipmentKey(reference)) ?? "null");
	if (!shipment) {
		if (await redis("SET", lockKey(reference), "1", "NX", "EX", LOCK_TTL) !== "OK") throw new Error(`Envio de ${reference} já está sendo criado por outra execução`);
		try {
			const again = await redis("GET", shipmentKey(reference));
			if (again) shipment = JSON.parse(again);
			else {
				const cart = await superfrete("/api/v0/cart", cartBody(order));
				if (!cart?.id) throw new Error(`SuperFrete não devolveu id do envio: ${JSON.stringify(cart)}`);
				shipment = {
					sfOrderId: cart.id,
					price: Number(cart.price),
					status: cart.status ?? "pending",
					createdAt: (/* @__PURE__ */ new Date()).toISOString()
				};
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
			if (opts.payNow) return {
				shipment,
				skipped: `etiqueta de R$ ${shipment.price} acima do limite confirmado (R$ ${payMax})`
			};
			if (!shipment.note) {
				shipment.note = `Etiqueta de R$ ${shipment.price} acima do limite automático (R$ ${env.sfAutoPayMax}): pagar no painel`;
				await redis("SET", shipmentKey(reference), JSON.stringify(shipment), "EX", ORDER_TTL);
				console.warn(reference, shipment.note);
			}
		} else {
			if (await redis("SET", `${lockKey(reference)}:pagar`, "1", "NX", "EX", LOCK_TTL) !== "OK") throw new Error(`Pagamento da etiqueta de ${reference} em andamento`);
			try {
				const res = await superfrete("/api/v0/checkout", { orders: [shipment.sfOrderId] });
				if (!res?.success) throw new Error(`SuperFrete não confirmou o pagamento: ${JSON.stringify(res)}`);
				const paid = res.purchase?.orders?.find((o) => o.id === shipment.sfOrderId);
				shipment = {
					...shipment,
					status: "released",
					tracking: paid?.tracking ?? null,
					paidAt: (/* @__PURE__ */ new Date()).toISOString()
				};
				await redis("SET", shipmentKey(reference), JSON.stringify(shipment), "EX", ORDER_TTL);
				console.log("Etiqueta paga", reference, shipment.sfOrderId, shipment.tracking);
			} finally {
				await redis("DEL", `${lockKey(reference)}:pagar`).catch(() => {});
			}
		}
	}
	return { shipment: shipment ?? void 0 };
}
/** Pagamento confirmado: etiqueta (idempotente) + e-mails (idempotentes). Lança se valer o MP tentar de novo. */
async function afterPaid(reference, paidAmount) {
	if (paidAmount !== void 0 && dbReady()) {
		const raw = await redis("GET", orderKey(reference));
		const total = raw ? JSON.parse(raw).total : void 0;
		if (total !== void 0 && !(paidAmount + .01 >= total)) {
			console.warn("Valor pago menor que o total do pedido: conferir manualmente", reference, paidAmount, total);
			return {
				shipment: null,
				skipped: "valor pago diverge do pedido",
				emails: {}
			};
		}
	}
	const result = await ensureShipment(reference);
	if (result.skipped) console.warn("Envio não criado automaticamente", reference, "-", result.skipped);
	let emails = {};
	if (dbReady()) {
		const raw = await redis("GET", orderKey(reference));
		if (raw) {
			const order = JSON.parse(raw);
			emails.confirmado = await sendOrderEmail("confirmado", order);
			if (result.shipment?.tracking) emails.enviado = await sendOrderEmail("enviado", order, result.shipment.tracking);
		} else emails = { confirmado: "pedido não encontrado" };
	}
	return {
		shipment: result.shipment?.sfOrderId ?? null,
		skipped: result.skipped ?? null,
		emails
	};
}
async function POST(req) {
	const url = new URL(req.url);
	const body = await req.json().catch(() => ({}));
	const type = body.type ?? url.searchParams.get("type") ?? url.searchParams.get("topic");
	const id = url.searchParams.get("data.id") ?? body.data?.id ?? url.searchParams.get("id");
	if (type !== "order" && type !== "payment" || !id) return json({ ok: true });
	if (!validSignature(req, String(id))) return json({ error: "assinatura inválida" }, 401);
	try {
		let paid, reference, paidAmount;
		if (type === "payment") {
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
		if (!paid || !reference) return json({
			ok: true,
			paid
		});
		return json({
			ok: true,
			paid,
			...await afterPaid(reference, paidAmount)
		});
	} catch (e) {
		console.error(e);
		return json({ error: "falha ao processar" }, 500);
	}
}
function GET() {
	return json({ ok: true });
}
const SF_STATUS = /* @__PURE__ */ new Set([
	"pending",
	"released",
	"posted",
	"delivered",
	"canceled",
	"cancelled"
]);
/**
* Busca na SuperFrete o estado real do envio (o dono pode pagar/postar direto no site deles) e atualiza o pedido.
* Devolve o estado novo, ou null se o pedido não tem envio.
*/
async function syncShipment(reference) {
	const raw = await redis("GET", shipmentKey(reference));
	if (!raw) return null;
	const s = JSON.parse(raw);
	if (!s.sfOrderId) return s;
	const info = await superfrete(`/api/v0/order/info/${encodeURIComponent(s.sfOrderId)}`);
	const st = String(info?.status ?? "").toLowerCase();
	if (!SF_STATUS.has(st)) return s;
	const next = {
		...s,
		status: st === "cancelled" ? "canceled" : st,
		tracking: info.tracking || s.tracking || null,
		...info.generated_at && !s.paidAt ? { paidAt: info.generated_at } : {},
		...info.posted_at ? { postedAt: info.posted_at } : {},
		...info.delivered_at ? { deliveredAt: info.delivered_at } : {},
		...info.print?.url && info.print.url.startsWith("https://etiqueta.superfrete.com/") ? { printUrl: info.print.url } : {}
	};
	if (next.status !== s.status || next.tracking !== s.tracking || next.printUrl !== s.printUrl) {
		await redis("SET", shipmentKey(reference), JSON.stringify(next), "EX", ORDER_TTL);
		console.log("Envio sincronizado", reference, s.status, "→", next.status);
	}
	return next;
}
/** Sincroniza todos os envios ainda em andamento (não entregues nem cancelados). */
async function syncOpenShipments() {
	let cursor = "0", checked = 0, changed = 0, rounds = 0;
	do {
		const [next, keys] = await redis("SCAN", cursor, "MATCH", "brk:envio:*", "COUNT", 200);
		cursor = String(next);
		for (const k of keys) {
			const cur = JSON.parse(await redis("GET", k) ?? "null");
			if (!cur || ["delivered", "canceled"].includes(cur.status)) continue;
			checked++;
			try {
				const n = await syncShipment(k.slice(10));
				if (n && (n.status !== cur.status || n.tracking !== cur.tracking)) changed++;
			} catch (err) {
				console.error("Sincronizar envio", k, String(err?.message ?? err).slice(0, 120));
			}
		}
	} while (cursor !== "0" && ++rounds < 50);
	return {
		checked,
		changed
	};
}
//#endregion
export { GET, POST, ensureShipment, syncOpenShipments, syncShipment };
