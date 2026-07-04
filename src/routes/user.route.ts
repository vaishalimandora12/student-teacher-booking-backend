import { Router } from "express";
import { errorResponse } from "../middleware/validation-error-middleware";
import * as validations from "../validation/_index";
import * as controllers from "../controller/_index";

const router: Router = Router();

export const userRoutes = [
    // Create User
    router.post("/users", validations.user.createUser,errorResponse,controllers.user.userController.createUser),
 
    // Create Teacher
    router.post("/teacher", validations.user.createTeacher,errorResponse,controllers.user.teacherController.createTeacher),
    
    // Create Session
    router.post("/session", validations.user.createSession,errorResponse,controllers.user.sessionController.createSession),

    //Aavailable Sessions
    router.get("/sessions/available", validations.user.getAvailableSessions,errorResponse,controllers.user.sessionController.getAvailableSessions),
    
    //Book Sessions
    router.post("/bookSession/:id", validations.user.bookSession,errorResponse,controllers.user.sessionController.bookSession),
   
    //Complete Sessions
    router.patch("/completeSession/:id", validations.user.completeSession,errorResponse,controllers.user.sessionController.completeSession),

    //User Sessions
    router.get("/userSession/:id", validations.user.getUserSessions,errorResponse,controllers.user.sessionController.getUserSessions),

];
