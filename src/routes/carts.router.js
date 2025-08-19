import { Router } from "express";
import CartsController from "../controllers/carts.controller.js";
import authMiddleware from "../middlewares/auth.middleware.js";

const cartsController = new CartsController();
const router = Router();

router.post('/', authMiddleware('user'), cartsController.addToCart);

export default router;