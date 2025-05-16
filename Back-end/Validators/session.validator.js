import { body } from "express-validator";
import validateRequest from "../Middleware/validateRequest.js";


const sessionValidator = [
    body("quizId")
        .isMongoId().withMessage("quizId must be a valid MongoId")
        .notEmpty().withMessage("quizId must not be empty"),
    
    
    
    
    
    //middleware checking for errors:
    validateRequest
]