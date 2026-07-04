import { NextFunction, Request, Response } from "express";
import { TeacherService } from "../../service/teacher.service";
import { _httpStatusService } from "../../utils/http.status";

class TeacherController {
  async createTeacher(req: Request, res: Response, next: NextFunction) {
    try {
      const { email, fullName, specialization,experience } = req.body;

      const teacher = await TeacherService.findOne({ email });
      if (teacher) {
        const error: any = new Error("Email already exists");
        error.status = _httpStatusService.status.conflict;
        return next(error);
      }

      const result = await TeacherService.create({
        email,
        fullName,
        specialization,
        experience
      });

      return res.status(_httpStatusService.status.created).json({
        status: _httpStatusService.status.created,
        success: true,
        message: "Teacher created successfully",
        data: result,
      });
    } catch (error) {
      next(error);
    }
  }
}

export const teacherController = new TeacherController();