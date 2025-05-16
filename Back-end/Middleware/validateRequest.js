import { validationResult } from 'express-validator';

export default function validateRequest(req, res, next) {
        
        const errors = validationResult(req);
        //if validation fails: send errors
        if(!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }
        next();
    }
