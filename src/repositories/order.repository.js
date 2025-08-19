import OrderDAO from "./daos/order.dao.js";

const orderDAO = new OrderDAO();

export default class orderRepository {
  async getOrders () {
  return await orderDAO.getOrders();
  }

  async getOrderById(oid) {
    return await orderDAO.getOrderById(oid)
  }

  async saveOrder(order) {
    return await orderDAO.saveOrder(order)
  }

  async updateOrder(oid, obj) {
    return await orderDAO.updateOrder(oid, obj)
  }
};