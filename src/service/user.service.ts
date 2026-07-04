import * as db from "../model/_index";

class userService {
  async create(payload: Object) {
    try {
      return await db.userModel.create(payload);
    } catch (error) {
      throw error;
    }
  }

  async findOne(payload: Object) {
    try {
      return await db.userModel.findOne(payload);
    } catch (error) {
      throw error;
    }
  }
}

export const UserService = new userService();