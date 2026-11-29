// Catálogo de produtos da loja
import type { Product } from "../types";
import { chuteiras } from "./chuteiras";
import { tenis } from "./tenis";
import { aplicarAjustes, painel } from "./painel";

const baseProducts: Product[] = 
[
  {
    "slug": "adizero-pro-4-brown-and-black",
    "name": "Adizero Pro 4 “Brown and Black”",
    "price": 349,
    "comparePrice": 599,
    "label": null,
    "images": [
      "/images/chuteira.webp"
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
    "images": [
      "/images/chuteira2.webp"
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
    "images": [
      "/images/chuteira3.webp"
    ],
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
    "images": [
      "/images/chuteira4.webp"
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
    "images": [
      "/images/sem-foto.svg"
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
    "images": [
      "/images/sem-foto.svg"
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
    "images": [
      "/images/sem-foto.svg"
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
    "images": [
      "/images/sem-foto.svg"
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
    "images": [
      "/images/sem-foto.svg"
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
    "images": [
      "/images/sem-foto.svg"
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
    "images": [
      "/images/sem-foto.svg"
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
    "images": [
      "/images/sem-foto.svg"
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
    "images": [
      "/images/sem-foto.svg"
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
    "images": [
      "/images/sem-foto.svg"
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
    "images": [
      "/images/sem-foto.svg"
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
    "images": [
      "/images/sem-foto.svg"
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
    "images": [
      "/images/sem-foto.svg"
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
    "images": [
      "/images/sem-foto.svg"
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
    "images": [
      "/images/sem-foto.svg"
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
    "images": [
      "/images/sem-foto.svg"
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
    "images": [
      "/images/sem-foto.svg"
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
    "images": [
      "/images/sem-foto.svg"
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
    "images": [
      "/images/sem-foto.svg"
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
    "images": [
      "/images/sem-foto.svg"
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
    "images": [
      "/images/sem-foto.svg"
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
    "images": [
      "/images/sem-foto.svg"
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
    "images": [
      "/images/sem-foto.svg"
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
    "images": [
      "/images/sem-foto.svg"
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
    "images": [
      "/images/sem-foto.svg"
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
    "images": [
      "/images/sem-foto.svg"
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
    "categories": [
      "chuteiras",
      "mercurial"
    ],
    "isNew": false,
    "installment12": 26.95
  },
  {
    "slug": "chuteira-mercurial-gripknit-1qd22",
    "name": "Chuteira Mercurial GRIPKNIT",
    "price": 249,
    "comparePrice": null,
    "label": null,
    "images": [
      "/images/sem-foto.svg"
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
    "categories": [
      "chuteiras",
      "mercurial"
    ],
    "isNew": false,
    "installment12": 26.95
  },
  {
    "slug": "chuteira-society-ebexe",
    "name": "Mercurial Vapor 16",
    "price": 329,
    "comparePrice": null,
    "label": null,
    "images": [
      "/images/mercurial-vapor-16.webp"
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
    "categories": [
      "chuteiras"
    ],
    "isNew": false,
    "installment12": 35.61
  },
  {
    "slug": "chuteira-vapor-atomknit-1i4ay",
    "name": "Chuteira Vapor FLYWEAVE ULTRA",
    "price": 329,
    "comparePrice": null,
    "label": null,
    "images": [
      "/images/sem-foto.svg"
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
    "categories": [
      "chuteiras",
      "mercurial"
    ],
    "isNew": false,
    "installment12": 35.61
  },
  {
    "slug": "chuteira-airzoom-gripknit-1yjl2",
    "name": "Chuteira Airzoom GRIPKNIT",
    "price": 249,
    "comparePrice": null,
    "label": null,
    "images": [
      "/images/sem-foto.svg"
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
    "categories": [
      "chuteiras",
      "mercurial"
    ],
    "isNew": false,
    "installment12": 26.95
  },
  {
    "slug": "adidas-f50-5o8lh",
    "name": "Adidas F50",
    "price": 250,
    "comparePrice": null,
    "label": null,
    "images": [
      "/images/sem-foto.svg"
    ],
    "sizes": [
      {
        "size": "38",
        "available": true
      }
    ],
    "categories": [
      "chuteiras"
    ],
    "isNew": false,
    "installment12": 27.06
  },
  {
    "slug": "chuteira-airzoom-gripknit-xq7ww",
    "name": "Chuteira Airzoom GRIPKNIT",
    "price": 249,
    "comparePrice": null,
    "label": null,
    "images": [
      "/images/sem-foto.svg"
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
    "categories": [
      "chuteiras",
      "mercurial"
    ],
    "isNew": false,
    "installment12": 26.95
  },
  {
    "slug": "chuteira-vapor-flyweave-ultra-168ny",
    "name": "Chuteira Vapor FLYWEAVE ULTRA",
    "price": 329,
    "comparePrice": null,
    "label": null,
    "images": [
      "/images/sem-foto.svg"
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
    "categories": [
      "chuteiras",
      "mercurial"
    ],
    "isNew": false,
    "installment12": 35.61
  },
  {
    "slug": "chuteira-vapor-atomknit-n5u8l",
    "name": "Chuteira Vapor ATOMKNIT",
    "price": 329,
    "comparePrice": null,
    "label": null,
    "images": [
      "/images/sem-foto.svg"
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
    "categories": [
      "chuteiras",
      "mercurial"
    ],
    "isNew": false,
    "installment12": 35.61
  },
  {
    "slug": "new-balance-530-1solc",
    "name": "New Balance 530",
    "price": 279,
    "comparePrice": null,
    "label": null,
    "images": [
      "/images/sem-foto.svg"
    ],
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
    "categories": [
      "530",
      "new-balance"
    ],
    "isNew": true,
    "installment12": 30.2
  },
  {
    "slug": "chuteira-phantom-moai5",
    "name": "Chuteira Phantom",
    "price": 299,
    "comparePrice": null,
    "label": null,
    "images": [
      "/images/sem-foto.svg"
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
    "categories": [
      "chuteiras",
      "nike"
    ],
    "isNew": true,
    "installment12": 32.36
  },
  {
    "slug": "chuteira-phantom-11455",
    "name": "Chuteira Phantom",
    "price": 299,
    "comparePrice": null,
    "label": null,
    "images": [
      "/images/sem-foto.svg"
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
    "categories": [
      "chuteiras",
      "nike"
    ],
    "isNew": true,
    "installment12": 32.36
  },
  {
    "slug": "chuteira-phantom-p6qlz",
    "name": "Chuteira Phantom",
    "price": 299,
    "comparePrice": null,
    "label": null,
    "images": [
      "/images/sem-foto.svg"
    ],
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
    "categories": [
      "chuteiras",
      "nike"
    ],
    "isNew": true,
    "installment12": 32.36
  },
  {
    "slug": "chuteira-phantom-ae2js",
    "name": "Chuteira Phantom",
    "price": 299,
    "comparePrice": null,
    "label": null,
    "images": [
      "/images/sem-foto.svg"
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
    "categories": [
      "chuteiras",
      "nike"
    ],
    "isNew": true,
    "installment12": 32.36
  },
  {
    "slug": "on-cloud-tcphase-1mxym",
    "name": "On Cloud TcPhase",
    "price": 279,
    "comparePrice": null,
    "label": null,
    "images": [
      "/images/sem-foto.svg"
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
    "categories": [
      "esportivos",
      "on-cloud"
    ],
    "isNew": true,
    "installment12": 30.2
  },
  {
    "slug": "on-cloud-tcphase-7ssem",
    "name": "On Cloud TcPhase",
    "price": 279,
    "comparePrice": null,
    "label": null,
    "images": [
      "/images/sem-foto.svg"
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
    "categories": [
      "esportivos",
      "on-cloud"
    ],
    "isNew": true,
    "installment12": 30.2
  },
  {
    "slug": "on-cloud-tcphase-tebc7",
    "name": "On Cloud TcPhase",
    "price": 279,
    "comparePrice": null,
    "label": null,
    "images": [
      "/images/sem-foto.svg"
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
    "categories": [
      "esportivos",
      "on-cloud"
    ],
    "isNew": true,
    "installment12": 30.2
  },
  {
    "slug": "on-cloud-tcphase-roerg",
    "name": "On Cloud TcPhase",
    "price": 279,
    "comparePrice": null,
    "label": null,
    "images": [
      "/images/sem-foto.svg"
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
      "esportivos",
      "on-cloud"
    ],
    "isNew": true,
    "installment12": 30.2
  },
  {
    "slug": "on-cloud-tcphase-ycpvh",
    "name": "On Cloud TcPhase",
    "price": 279,
    "comparePrice": null,
    "label": null,
    "images": [
      "/images/sem-foto.svg"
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
      }
    ],
    "categories": [
      "esportivos",
      "on-cloud"
    ],
    "isNew": true,
    "installment12": 30.2
  },
  {
    "slug": "on-cloud-tcphase-tlbhr",
    "name": "On Cloud TcPhase",
    "price": 279,
    "comparePrice": null,
    "label": null,
    "images": [
      "/images/sem-foto.svg"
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
    "categories": [
      "esportivos",
      "on-cloud"
    ],
    "isNew": true,
    "installment12": 30.2
  },
  {
    "slug": "on-cloud-tcphase-y9nh0",
    "name": "On Cloud TcPhase",
    "price": 279,
    "comparePrice": null,
    "label": null,
    "images": [
      "/images/sem-foto.svg"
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
    "categories": [
      "esportivos",
      "on-cloud"
    ],
    "isNew": true,
    "installment12": 30.2
  },
  {
    "slug": "on-cloud-tcphase-188no",
    "name": "On Cloud TcPhase",
    "price": 279,
    "comparePrice": null,
    "label": null,
    "images": [
      "/images/sem-foto.svg"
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
    "categories": [
      "esportivos",
      "on-cloud"
    ],
    "isNew": true,
    "installment12": 30.2
  },
  {
    "slug": "airmax-tn-1ayt4",
    "name": "Air Max TN “Crimson Tint”",
    "price": 249.9,
    "comparePrice": null,
    "label": "2 PARES POR R$350,00",
    "images": [
      "/images/sem-foto.svg"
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
    "images": [
      "/images/sem-foto.svg"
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
    "images": [
      "/images/sem-foto.svg"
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
    "images": [
      "/images/sem-foto.svg"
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
    "images": [
      "/images/sem-foto.svg"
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
    "images": [
      "/images/sem-foto.svg"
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
    "images": [
      "/images/sem-foto.svg"
    ],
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
    "images": [
      "/images/sem-foto.svg"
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
        "size": "34",
        "available": true
      }
    ],
    "categories": [
      "530",
      "new-balance"
    ],
    "isNew": true,
    "installment12": 30.2
  },
  {
    "slug": "new-balance-530-fl4e7",
    "name": "New Balance 530",
    "price": 279,
    "comparePrice": null,
    "label": null,
    "images": [
      "/images/sem-foto.svg"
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
      }
    ],
    "categories": [
      "530",
      "new-balance"
    ],
    "isNew": true,
    "installment12": 30.2
  },
  {
    "slug": "new-balance-530-186x7",
    "name": "New Balance 530",
    "price": 279,
    "comparePrice": null,
    "label": null,
    "images": [
      "/images/sem-foto.svg"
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
      }
    ],
    "categories": [
      "530",
      "new-balance"
    ],
    "isNew": true,
    "installment12": 30.2
  },
  {
    "slug": "adizero-prime-x3-610vb",
    "name": "Adizero Prime x3",
    "price": 399,
    "comparePrice": null,
    "label": null,
    "images": [
      "/images/sem-foto.svg"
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
    "categories": [
      "adizero-prime-x3",
      "esportivos"
    ],
    "isNew": false,
    "installment12": 43.19
  },
  {
    "slug": "adizero-prime-x3-12dmo",
    "name": "Adizero Prime x3",
    "price": 399,
    "comparePrice": null,
    "label": null,
    "images": [
      "/images/sem-foto.svg"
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
    "categories": [
      "adizero-prime-x3",
      "esportivos"
    ],
    "isNew": false,
    "installment12": 43.19
  },
  {
    "slug": "adizero-prime-x3-1l95l",
    "name": "Adizero Prime x3",
    "price": 399,
    "comparePrice": null,
    "label": null,
    "images": [
      "/images/sem-foto.svg"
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
    "categories": [
      "adizero-prime-x3",
      "esportivos"
    ],
    "isNew": false,
    "installment12": 43.19
  },
  {
    "slug": "tenis-esportivo-nike-air-vomero-ptpt4",
    "name": "Tênis esportivo Nike Air Vomero",
    "price": 379,
    "comparePrice": null,
    "label": null,
    "images": [
      "/images/sem-foto.svg"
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
    "images": [
      "/images/sem-foto.svg"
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
    "images": [
      "/images/sem-foto.svg"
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
    "images": [
      "/images/sem-foto.svg"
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
    "images": [
      "/images/sem-foto.svg"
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
    "images": [
      "/images/sem-foto.svg"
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
    "images": [
      "/images/sem-foto.svg"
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
    "categories": [
      "adidas-hyperboost",
      "esportivos"
    ],
    "isNew": false,
    "installment12": 43.19
  },
  {
    "slug": "adidas-hyperboost-rt1z7",
    "name": "Adidas Hyperboost “Branco/Vermelho”",
    "price": 399,
    "comparePrice": null,
    "label": null,
    "images": [
      "/images/sem-foto.svg"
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
    "categories": [
      "adidas-hyperboost",
      "esportivos"
    ],
    "isNew": false,
    "installment12": 43.19
  },
  {
    "slug": "adizero-prime-x3-1jjvi",
    "name": "Adizero Prime x3",
    "price": 399,
    "comparePrice": null,
    "label": null,
    "images": [
      "/images/sem-foto.svg"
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
    "categories": [
      "adizero-prime-x3",
      "esportivos"
    ],
    "isNew": false,
    "installment12": 43.19
  },
  {
    "slug": "adizero-prime-x3-1pbfz",
    "name": "Adizero Prime x3",
    "price": 399,
    "comparePrice": null,
    "label": null,
    "images": [
      "/images/sem-foto.svg"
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
    "categories": [
      "adizero-prime-x3",
      "esportivos"
    ],
    "isNew": false,
    "installment12": 43.19
  },
  {
    "slug": "adizero-prime-x3-qb8f8",
    "name": "Adizero Prime x3",
    "price": 399,
    "comparePrice": null,
    "label": null,
    "images": [
      "/images/sem-foto.svg"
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
    "categories": [
      "adizero-prime-x3",
      "esportivos"
    ],
    "isNew": false,
    "installment12": 43.19
  }
];

// As chuteiras antigas saíram: todas as chuteiras agora vêm de ./chuteiras
const isChuteira = (p: Product) => p.categories.includes("chuteiras") || /chuteira/i.test(p.name);
// Os Air Max TN antigos (sem foto) também saíram: os novos vêm de ./tenis junto com a Mizuno
const isOldTn = (p: Product) => p.categories.includes("air-max-tn");
// Produto sem foto não aparece na loja
const hasPhoto = (p: Product) => !p.images[0]?.includes("sem-foto");
// Futsal do WhatsApp (sufixo -fsNN) fica fora do site até o dono aprovar as fotos (ver PROGRESSO.md)
const isPendingFutsal = (p: Product) => /-fs\d+$/.test(p.slug);
export const products: Product[] = aplicarAjustes([...painel, ...baseProducts.filter((p) => !isChuteira(p) && !isOldTn(p)), ...chuteiras, ...tenis.map((p) => ({ ...p, categories: [...p.categories, "tenis"] }))].filter(hasPhoto).filter((p) => !isPendingFutsal(p)));


const slugsOf = (tipo: string, limit = 12) =>
  aplicarAjustes([...painel, ...chuteiras, ...tenis]).filter((p) => !isPendingFutsal(p)).filter((p) => p.categories.includes(tipo)).slice(0, limit).map((p) => p.slug);

export const homeSections = {
  "promo500": [
    "puma-future-neymar-laranja-campo",
    "adidas-f50-elite-roxo-branco-campo-wa02",
    "adidas-f50-pro-branco-vermelho-society-wa04",
    "nike-phantom-6-elite-branco-verde-campo-wa09",
    "nike-phantom-6-elite-azul-claro-rosa-campo-wa10",
    "nike-phantom-6-elite-branco-azul-rosa-campo-wa11",
    "nike-phantom-6-elite-cinza-azul-marinho-campo-wa14",
    "nike-phantom-6-elite-amarelo-neon-rosa-campo-wa15",
    "nike-phantom-6-elite-vermelho-rosa-campo-wa16",
    "nike-phantom-6-elite-branco-laranja-campo-wa18",
    "nike-phantom-6-elite-preto-azul-galaxy-campo-wa19"
  ],
  "tn350": [
    "air-max-tn-voltage-purple",
    "air-max-tn-purple-dragon",
    "air-max-tn-deadpool",
    "air-max-tn-paris",
    "air-max-tn-purple-dragon-xwoqm",
    "air-max-tn-killer-whale",
    "air-max-tn-black-white",
    "air-max-tn-black-metalic",
    "air-max-tn-barcelona",
    "air-max-tn-balatic-blue",
    "air-max-tn-firecracker",
    "air-max-tn-black"
  ],
  "dn8400": [
    "air-max-dn8-gray-and-black",
    "air-max-dn8-white-yellow",
    "air-max-dn8-bege",
    "air-max-dn8-all-white",
    "air-max-dn8-black-pink",
    "air-max-dn8-pink-7vnyj",
    "air-max-dn8-lead-and-red",
    "air-max-dn8-black-and-gray",
    "air-max-dn8-silver",
    "air-max-dn8-red",
    "air-max-dn8-blue",
    "air-max-dn8-yellow"
  ],
  "chuteirasCampo": slugsOf("chuteira-campo", 13).filter((s) => s !== "puma-future-neymar-laranja-campo").slice(0, 12),
  "chuteirasSociety": slugsOf("chuteira-society"),
  "chuteirasFutsal": slugsOf("chuteira-futsal"),
  "airMaxTn": slugsOf("air-max-tn", 15),
  "mizuno": slugsOf("mizuno"),
  "esportivos": [
    "adizero-prime-x3-610vb",
    "adizero-prime-x3-12dmo",
    "adizero-prime-x3-1l95l",
    "tenis-esportivo-nike-air-vomero-ptpt4",
    "tenis-esportivo-nike-air-vomero-k8bsb",
    "tenis-esportivo-nike-air-vomero-1i1dy",
    "tenis-esportivo-nike-air-vomero-xynvf",
    "tenis-esportivo-nike-air-vomero-rehsd",
    "tenis-esportivo-nike-air-vomero-1xrti",
    "adidas-hyperboost-grafite-1cc32",
    "adidas-hyperboost-rt1z7",
    "adizero-prime-x3-1jjvi",
    "adizero-prime-x3-1pbfz",
    "adizero-prime-x3-qb8f8"
  ]
};
