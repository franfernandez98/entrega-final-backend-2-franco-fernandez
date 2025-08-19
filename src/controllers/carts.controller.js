import CartService from "../services/cart.service.js";

const cartService = new CartService();

class CartsController {
async addToCart (req, res) {
const cart =await cartService.addToCart();
 const { bid } = req.params;
    const { product } = req.body;
    const response = await cartService.addNewProduct(bid, product)
    res.json({ status: "added", response })}
 }
export default CartsController