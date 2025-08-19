import UserDAO from "./daos/user.dao.js";

const userDAO = new UserDAO()

export default class userRepository {
  async getUsers() {
    return await userDAO.getUsers();
  }

  async getUserById(uid) {
    return await userDAO.getUserById(uid);
  }

  async saveUser(userObj) {
    return await userDAO.saveUser(userObj)
  }

  async updateUser(uid, obj) {
    return await userDAO.updateUser(uid, obj)
  }
};

