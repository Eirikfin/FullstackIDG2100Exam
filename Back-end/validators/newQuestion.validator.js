import { body } from "express-validator";
import validateRequest from "../middleware/validateRequest.js";

const newQuestionValidator = [
    body("question.questionType")
        .notEmpty().withMessage("Must provide a questionType")
        .isString().withMessage("questionType must be a string")
        .isIn(["isAi", "selectAi"]).withMessage("questionType value must be 'isAi' or 'selectAi'"),
    body("question.questionText")
        .notEmpty().withMessage("Must provide questionText")
        .isString().withMessage("questionText must be a string")
        .isLength({min: 1, max: 100}).withMessage("question length must be between 1 and 100 characthers"),
    body("question.artifacts")
        .isArray({min: 1}).withMessage("At least one artifact must be included"),
    body("question.artifacts.*.path")
        .isString().withMessage('Artifact path must be a string')
        .notEmpty().withMessage('Artifact path is required'),
    body("question.artifacts.*.mediaType")
        .isIn(['image', 'video', 'audio', 'text']).withMessage('Invalid mediaType'),
    body("question.artifacts.*.aiGenerated")
        .isBoolean().withMessage('aiGenerated must be a boolean'),
    body("question.correctAnswer")
        .isString().withMessage('correctAnswer must be a string')
        .notEmpty().withMessage('correctAnswer is required'),
    body("question.explaination.technical")
        .isString().withMessage('technical explanation must be a string'),
    body("question.explaination.considerations")
        .optional()
        .isString().withMessage('considerations explanation must be a string'),

    validateRequest   
]

export default newQuestionValidator;