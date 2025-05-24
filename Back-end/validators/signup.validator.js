import { body } from "express-validator";
import validateRequest from "../middleware/validateRequest.js";

export const signupValidator = [
    body("username")
        .isString().withMessage("Username must be a string")
        .isLength({ min: 3, max: 16 }).withMessage("Username must be 3-16 characters")
        .matches(/^[a-zA-Z]+$/).withMessage("Username must only contain letters"),
    body("email")
        .isEmail().withMessage("Must be a valid email")
        .normalizeEmail(),
    body("password")
        .isLength({ min: 8 }).withMessage("Password must be at least 8 characters")
        .matches(/[A-Z]/).withMessage("Must contain an uppercase letter")
        .matches(/[a-z]/).withMessage("Must contain a lowercase letter")
        .matches(/\d/).withMessage("Must contain a number")
        .matches(/[!@#$%^&*]/).withMessage("Must contain a special character"),
    validateRequest
];