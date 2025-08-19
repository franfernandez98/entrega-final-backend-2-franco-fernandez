import ProductService from "../services/product.service.js";

const productService = new ProductService();

class ProductController { 
async createProduct (req, res) {
const response = await productService.createproduct(req.body)
    if(!response) {
      return res.status(400).json({ status: "failed", message: "Error to create product (view console)"})
    }
    res.json({ status: "success", response  });}

async updateProduct  (req, res)  {
const product =await productService.createProduct();
res.json({ message: 'Producto creado exitosamente (Admin)' });
};
    

async deleteProduct (req, res)  {
const deleteProduct  = await productService.deleteProduct();
res.json({ message: 'Producto eliminado exitosamente (Admin)' });
}
 };

 export default ProductController