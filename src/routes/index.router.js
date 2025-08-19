import { Router } from "express";
import usersRouter from "./users.router.js";
import businessRouter from "./business.router.js";
import ordersRouter from "./orders.router.js";
import cartsRouter from "./carts.router.js";
import checkoutRouter from "./checkout.router.js";
import productsRouter from "./products.router.js"

const indexRouter = Router();

indexRouter.use("/users", usersRouter);
indexRouter.use("/business", businessRouter);
indexRouter.use("/orders", ordersRouter);
indexRouter.use("/carts", cartsRouter);
indexRouter.use("/checkout", checkoutRouter);
indexRouter.use("/products", productsRouter);


export default indexRouter;