import { body,param } from "express-validator";

export const createSession = [
  body("teacherId")
    .notEmpty()
    .withMessage("Teacher ID is required"),

  body("startTime")
    .notEmpty()
    .withMessage("Start time is required"),

  body("endTime")
    .notEmpty()
    .withMessage("End time is required"),

  body("endTime").custom((value, { req }) => {
    const start = new Date(req.body.startTime);
    const end = new Date(value);
    if (end <= start) {
      throw new Error("End time must be greater than start time");
    }
    return true;
  }),
];

import { query } from "express-validator";

export const getAvailableSessions = [
  query("dateTimestamp")
    .notEmpty()
    .withMessage("dateTimestamp is required")
    .withMessage(
      "dateTimestamp must be a valid(e.g. 2026-07-05T00:00:00.000Z)"
    ),
];

export const bookSession = [
  param("id")
    .isMongoId()
    .withMessage("Invalid session id"),

  body("userId")
    .notEmpty()
    .withMessage("User ID is required")
    .isMongoId()
    .withMessage("Invalid user ID"),
];

export const completeSession = [
  param("id")
    .isMongoId()
    .withMessage("Invalid session id"),
];