import express from 'express';
import { requireAdmin, requireAuth } from '../middleware/auth.js';
import {
  getProduct,
  getProductId,
  toCreateProduct,
  toDeleteProduct,
  toUpdateProduct,
  getMyProduct
} from '../controller/productController.js';

const productRouter = express.Router();

productRouter.get('/', getProduct);

// FIXED ROUTE
productRouter.get('/my', requireAuth, requireAdmin, getMyProduct);

productRouter.get('/:id', getProductId);

productRouter.post('/', requireAuth, requireAdmin, toCreateProduct);
productRouter.delete('/:id', requireAuth, requireAdmin, toDeleteProduct);
productRouter.put('/:id', requireAuth, requireAdmin, toUpdateProduct);

export default productRouter;
