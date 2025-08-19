import productModel from "./mongo/models/product.model.js";

class ProductDAO{
    async updateProduct(pid, obj) {
    try {
      let result = await productModel.updateOne({ _id: pid }, { $set: obj });
      return result;
    } catch (error) {
      console.error({ error });
      return null;
    }
  }

  async saveProduct(productObj) {
    try {
      let product = await productModel.create(productObj);
      console.log({...product})
      return product;
    } catch (error) {
      console.error({ error });
      return null;
    }
  }

   async deleteProduct() {
      try{
      let result = await productModel.delete({});
      } catch (error){
       console.error({error})
       return null
      }
  
   }
};

export default ProductDAO