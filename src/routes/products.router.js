import { Router } from "express"; 
import ProductController from "../controllers/products.controller.js";
import authMiddleware from "../middlewares/auth.middleware.js";

const productController = new ProductController();
const router = Router();

router.post('/', authMiddleware('admin'), productController.createProduct);
router.put('/:id', authMiddleware('admin'), productController.updateProduct);
router.delete('/:id', authMiddleware('admin'), productController.deleteProduct);

export default router;