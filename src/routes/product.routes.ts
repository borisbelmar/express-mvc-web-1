import { Router } from 'express'
import { createAction, createForm, index, show } from '../controllers/product.controller'

const productRouter = Router()

productRouter.get('/', index)
productRouter.post('/', createAction)
productRouter.get('/create', createForm)
productRouter.get('/:id', show)

export default productRouter
