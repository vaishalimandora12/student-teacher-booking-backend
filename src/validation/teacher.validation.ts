import { body } from "express-validator";

export const createTeacher = [
  body("fullName")
    .notEmpty()
    .withMessage("Full name is required"),

  body("email")
    .notEmpty()
    .withMessage("Email is required")
    .isEmail()
    .withMessage("Invalid email"),

  body("specialization")
    .notEmpty()
    .withMessage("Specialization is required"),

    
  body("experience")
    .notEmpty()
    .withMessage("Experience is required"),
];