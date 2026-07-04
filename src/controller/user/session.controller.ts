import { NextFunction, Request, Response } from "express";
import { TeacherService } from "../../service/teacher.service";
import { SessionService } from "../../service/session.service";
import { UserService } from "../../service/user.service";
import { _httpStatusService } from "../../utils/http.status";
import mongoose from "mongoose";
import { enumType } from "../../utils/enum";
class SessionController {
async createSession(req: Request, res: Response, next: NextFunction) {
  try {
    const { teacherId, startTime, endTime } = req.body;
    const teacher = await TeacherService.findOne({_id:teacherId});
    if (!teacher) {
      const error: any = new Error("Teacher not found");
      error.status = _httpStatusService.status.NotFound;
      return next(error);
    }
    const session = await SessionService.create({
      teacherId,
      startTime,
      endTime,
      status: "AVAILABLE",
    });

    return res.status(_httpStatusService.status.created).json({
      success: true,
      status: _httpStatusService.status.created,
      message: "Session created successfully",
      data: session,
    });
  } catch (error) {
    next(error);
  }
 }

async getAvailableSessions(req: Request,res: Response,next: NextFunction) {
    try {
     const { dateTimestamp,page,limit }:any = req.query;
     let query = {
        page: parseInt(page) || 1,
        limit: parseInt(limit) || 10,
      };
      const sessions = await SessionService.getAvailableSessions(dateTimestamp,query);

      return res.status(_httpStatusService.status.OK).json({
        success: true,
        status: _httpStatusService.status.OK,
        message: "Available sessions fetched successfully",
        data: sessions,
      });
    } catch (error) {
      next(error);
    }
  }
async bookSession(req: Request,res: Response,next: NextFunction) {
    try {
      const { id }:any = req.params;
      const { userId } = req.body;
      const user = await UserService.findOne({_id:userId});
      if (!user) {
        const error: any = new Error("User not found");
        error.status = _httpStatusService.status.NotFound;
        return next(error);
      }
      const session = await SessionService.findOne({_id:new mongoose.Types.ObjectId(id)});
      if (!session) {
        const error: any = new Error("Session not found");
        error.status = _httpStatusService.status.NotFound;
        return next(error);
      }

      if (session.status !== enumType.sessionStatus.available) {
        const error: any = new Error("Session is not available for booking");
        error.status = _httpStatusService.status.conflict;
        return next(error);
      }
      const result = await SessionService.updateSession({_id:new mongoose.Types.ObjectId(id)},
      {
        status: enumType.sessionStatus.booked,
        userId:userId,
      });
      return res.status(_httpStatusService.status.OK).json({
        success: true,
        status: _httpStatusService.status.OK,
        message: "Session booked successfully",
        data: result,
      });
    } catch (error) {
      next(error);
    }
  }

async completeSession(req: Request,res: Response,next: NextFunction) {
    try {
      const { id }:any = req.params;
      const session = await SessionService.findOne({_id:new mongoose.Types.ObjectId(id)});
      if (!session) {
        const error: any = new Error("Session not found");
        error.status = _httpStatusService.status.NotFound;
        return next(error);
      }
      if (session.status !== enumType.sessionStatus.booked) {
        const error: any = new Error(
          "Only booked sessions can be marked as completed"
        );
        error.status = _httpStatusService.status.conflict;
        return next(error);
      }
      const result = await SessionService.updateSession({_id:new mongoose.Types.ObjectId(id)},
      {
        status: enumType.sessionStatus.completed,
        completedAt: new Date(),
      });

      return res.status(_httpStatusService.status.OK).json({
        success: true,
        status: _httpStatusService.status.OK,
        message: "Session marked as completed successfully",
        data: result,
      });
    } catch (error) {
      next(error);
    }
  }

async getUserSessions(req: Request, res: Response, next: NextFunction) {
    try {
      const { id }:any = req.params;
      const user = await UserService.findOne({_id:new mongoose.Types.ObjectId(id)});

      if (!user) {
        const error: any = new Error("User not found");
        error.status = _httpStatusService.status.NotFound;
        return next(error);
      }

      const result = await SessionService.getUserSessions(id);

      return res.status(_httpStatusService.status.OK).json({
        success: true,
        status: _httpStatusService.status.OK,
        message: "User sessions fetched successfully",
        data: result,
      });
    } catch (error) {
      next(error);
    }
  }
}

export const sessionController = new SessionController();