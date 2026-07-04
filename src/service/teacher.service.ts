import * as db from "../model/_index";

class teacherService {
  async create(payload: Object) {
    try {
      return await db.teacherModel.create(payload);
    } catch (error) {
      throw error;
    }
  }

  async findOne(payload: Object) {
    try {
      return await db.teacherModel.findOne(payload);
    } catch (error) {
      throw error;
    }
  }
}

export const TeacherService = new teacherService();