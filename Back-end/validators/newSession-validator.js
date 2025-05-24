import { body } from "express-validator";
import validateRequest from "../middleware/validateRequest";

const validateSession = [
    body("quizId")
        .isMongoId().withMessage("Id must be a valid mongo Id.")
        .notEmpty().withMessage("quizId must not be empty"),
    body("startTime")
        .isDate().withMessage("startTime must be a Date.")
        .notEmpty().withMessage("startTime must not be empty"),
    body("status")
        .isString().withMessage("status must be a string")
        .notEmpty().withMessage("status must not be empty")
        .isIn(["active", "abandoned", "finished"]).withMessage("status must have a valid value"),



    validateRequest
]

export default validateSession;