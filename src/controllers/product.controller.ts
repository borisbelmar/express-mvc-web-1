import { Request, Response } from 'express'
import { getAll, getById, create } from '../models/product.model'

export const index = (_req: Request, res: Response): void => {
  const products = getAll()
  res.render('products/index', { products })
}

export const show = (req: Request, res: Response): void => {
  const id = parseInt(req.params.id as string)
  const product = getById(id)

  if (!product) {
    res.status(404).render('404', { message: 'Product not found' })
    return
  }

  res.render('products/show', { product })
}

export const createForm = (_req: Request, res: Response): void => {
  res.render('products/create')
}

export const createAction = (req: Request, res: Response): void => {
  const { name, price, description } = req.body
  const newProduct = create({ name, price, description })
  res.redirect(`/products/${newProduct.id}`)
}
