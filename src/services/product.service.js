import ProductDAO from "../repositories/daos/product.dao.js";

const productDAO = new ProductDAO();

class ProductService{
    async createProduct() {
        return await productDAO.saveProductProduct(body);
    }

    async updateProduct() {
        return await productDAO.updateProduct();
    }

    async deleteProduct() {
        return await productDAO.deleteProduct();
    }
};

export default ProductService