import { createUser ,getUserSessions} from "./user.validation";
import { createTeacher } from "./teacher.validation";
import { createSession,getAvailableSessions,bookSession,completeSession } from "./session.validation";

export const user = {
    createUser,
    createTeacher,
    createSession,
    getAvailableSessions,
    bookSession,
    completeSession,
    getUserSessions
};

