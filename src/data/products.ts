
export interface Product {
  id: number
  name: string
  image: string
  imageAlt: string
  originalPrice: number
  price: number
  discount: number
  installments: string
  freeShipping: boolean
  specialOffer: boolean
}

export const products: Product[] = [
  {
    id: 1,
    name: 'Perfume Feminino Athena 100ml Amakha Paris',
    image: '/images/produto-01.png',
    imageAlt: 'Perfume Athena',
    originalPrice: 320,
    price: 255,
    discount: 10,
    installments: '12x R$ 18,75 sem juros',
    freeShipping: true,
    specialOffer: true,
  },
  {
    id: 2,
    name: 'Perfume Feminino Fortune 100ml Amakha Paris',
    image: '/images/produto-02.png',
    imageAlt: 'Perfume Fortune',
    originalPrice: 320,
    price: 255,
    discount: 10,
    installments: '12x R$ 18,75 sem juros',
    freeShipping: true,
    specialOffer: false,
  },
  {
    id: 3,
    name: 'Perfume Feminino RB Romântico 100ml Amakha Paris',
    image: '/images/produto-03.png',
    imageAlt: 'Perfume RB Romântico',
    originalPrice: 320,
    price: 255,
    discount: 10,
    installments: '12x R$ 18,75 sem juros',
    freeShipping: true,
    specialOffer: false,
  },
  {
    id: 4,
    name: 'Perfume Feminino DB Romântica 100ml Amakha Paris',
    image: '/images/produto-04.png',
    imageAlt: 'Perfume DB Romântica',
    originalPrice: 320,
    price: 255,
    discount: 10,
    installments: '12x R$ 18,75 sem juros',
    freeShipping: true,
    specialOffer: false,
  },
  {
    id: 5,
    name: 'Perfume Feminino Chic Womman 100ml Amakha Paris',
    image: '/images/produto-05.png',
    imageAlt: 'Perfume Chic Woman',
    originalPrice: 320,
    price: 255,
    discount: 10,
    installments: '12x R$ 18,75 sem juros',
    freeShipping: true,
    specialOffer: false,
  },
]
