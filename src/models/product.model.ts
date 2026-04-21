export interface Product {
  id: number
  name: string
  price: number
  description: string
}

const products: Product[] = [
  { id: 1, name: 'Pro Laptop', price: 999990, description: 'High-performance laptop for development.' },
  { id: 2, name: 'Wireless Mouse', price: 29990, description: 'Ergonomic mouse with rechargeable battery.' },
  { id: 3, name: 'Mechanical Keyboard', price: 79990, description: 'Mechanical keyboard with blue switches.' },
  { id: 4, name: '27" Monitor', price: 349990, description: '4K monitor with IPS panel.' },
  { id: 5, name: 'USB-C Hub', price: 19990, description: 'Multiport hub with HDMI and USB 3.0.' },
]

export const getAll = (): Product[] => {
  return products
}

export const getById = (id: number): Product | undefined => {
  return products.find(product => product.id === id)
}

export const create = (product: Omit<Product, 'id'>): Product => {
  const newProduct: Product = {
    id: products.length + 1,
    name: product.name,
    price: product.price,
    description: product.description
  }
  products.push(newProduct)
  return newProduct
}
