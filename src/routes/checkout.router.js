import { Router } from "express";
import cartModel  from "../repositories/daos/mongo/models/cart.model.js";
import { Ticket } from "../repositories/daos/mongo/models/ticket.model.js";
import { v4 as uuidv4 } from "uuid";

const router = Router();

// Ruta para cerrar compra
router.post("/checkout/:cid", async (req, res) => {
  try {
    const { cid } = req.params;
    const { purchaser } = req.body; // email o nombre del comprador

    const cart = await cartModel.findById(cid).populate("products.product");

    if (!cart) {
      return res.status(404).json({ message: "Carrito no encontrado" });
    }

    if (cart.products.length === 0) {
      return res.status(400).json({ message: "El carrito está vacío" });
    }

    // Calcular total y cantidad
    let total = 0;
    let totalQuantity = 0;

    const ticketProducts = cart.products.map(item => {
      const subtotal = item.product.price * item.quantity;
      total += subtotal;
      totalQuantity += item.quantity;

      return {
        product: item.product._id,
        quantity: item.quantity,
        price: item.product.price
      };
    });

    // Crear ticket
    const ticket = new Ticket({
      code: uuidv4(),
      amount: total,
      quantity: totalQuantity,
      purchaser,
      products: ticketProducts
    });

    await ticket.save();

    // Vaciar carrito
    cart.products = [];
    await cart.save();

    res.status(201).json({
      message: "Compra realizada con éxito",
      ticket
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error en el checkout" });
  }
});

export default router;