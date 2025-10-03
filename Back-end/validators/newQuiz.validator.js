import { body } from "express-validator";
import validateRequest from "../middleware/validateRequest.js";


const NewQuizValidator = [
body("title")
    .isString().withMessage("title must be a string")
    .isLength({max: 100}).withMessage("title is too long, can't be more than 100 characters")
    .notEmpty().withMessage("title can not be empty"),
body("description")
    .isString().withMessage("description must be a string")
    .notEmpty().withMessage("description must not be empty")
    .isLength({max: 255}).withMessage("description is too long, can't be more than 255 characters"),

validateRequest
]

export default NewQuizValidator