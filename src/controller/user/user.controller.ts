import { NextFunction, Request, Response } from "express";
import { UserService } from "../../service/user.service";
import { _httpStatusService } from "../../utils//http.status";

class UserController {
  async createUser(req: Request, res: Response, next: NextFunction) {
    try {
      const { email ,fullName,phone} = req.body;

      const user = await UserService.findOne({ email });

      if (user) {
        const error: any = new Error("Email already exists");
        error.status = _httpStatusService.status.conflict;
        return next(error);
      }

      const result = await UserService.create({
        email:email,
        fullName:fullName,
        phone:phone
      });
      return res.status(_httpStatusService.status.created).json({
        status: _httpStatusService.status.created,
        success: true,
        message: "User created successfully",
        data: result,
      });

    } catch (error) {
        next(error);
    }
  }
  
}

export const userController = new UserController();