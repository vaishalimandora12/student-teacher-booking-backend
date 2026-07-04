import { validationResult } from "express-validator";
import { Request, Response, NextFunction } from "express";
import { _httpStatusService } from "../utils/http.status";

export const errorResponse = (req: Request, res: Response, next: NextFunction) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(_httpStatusService.status.UnprocessableEntity).json({
                status: _httpStatusService.status.UnprocessableEntity,
                message: "  validate all fields ",
                errors: errors.array({ onlyFirstError: true }),
            });
        } else {
            next();
        }
    } catch (error:any) {
        return res.status(_httpStatusService.status.serverError).json({
          status: _httpStatusService.status.serverError,
          message: error.message,
        });
    }
};
