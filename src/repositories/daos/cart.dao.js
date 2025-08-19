import cartModel from "../../repositories/daos/mongo/models/cart.model.js"

class CartDAO{
 async addToCart() {
    try{
    let result = await cartModel.find({});
    } catch (error){
     console.error({error})
     return null
    }

 }
};

export default CartDAO