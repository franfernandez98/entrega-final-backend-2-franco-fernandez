import CartDAO from "../repositories/daos/cart.dao.js"

const cartDAO = new CartDAO ();

class CartService{
async addToCart(){
 return await cartDAO.addToCart();
}
}

export default CartService