import { body, validationResult } from 'express-validator';
import validateRequest from '../Middleware/validateRequest.js';

const researcherValidator = [
    body("name")
        .isString().withMessage("Name must be a string")
        .notEmpty().withMessage("Name must not be empty")
        .isLength({max: 100}).withMessage("Name is too long, must be less than 100 characters"),
    body("email")
        .isEmail().withMessage("Must be a valid email")
        .notEmpty().withMessage("Must provide an email address"),
    body("password")
        .isString().withMessage("Password must be a string")
        .isLength({min: 8, max: 120}).withMessage("Password must contain atleast 8 characters")
        .matches(/[A-Z]/).withMessage("Must contain at least 1 uppercase character.")
        .matches(/[a-z]/).withMessage("Must contain at least 1 lowercase character")
        .matches(/[0-9]/).withMessage("Must contain at least 1 number"),

    //middleware checking for errors:
    validateRequest
    
];

export default researcherValidator;





