import UserRepository from "../repositories/user.repository.js"

const userRepository = new UserRepository();

class UserService {
  async getAll() {
    return await userDAO.getUsers();
  }

  async getById(uid) {
    return await userDAO.getUserById(uid);
  }

  async createUser(body) {
    return await userDAO.saveUser(body)
  }
};

export default UserService