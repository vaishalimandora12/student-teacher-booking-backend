import { body ,param} from "express-validator";

export const createUser = [
  body("fullName")
    .notEmpty()
    .withMessage("Full name is required"),

  body("email")
    .notEmpty()
    .withMessage("Email is required")
    .isEmail()
    .withMessage("Invalid email"),

  body("phone")
    .notEmpty()
    .withMessage("Phone number is required"),
];

export const getUserSessions = [
  param("id")
    .isMongoId()
    .withMessage("Invalid user id"),
];