import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
dotenv.config();

const { ACCESS_TOKEN_SECRET, REFRESH_TOKEN_SECRET } = process.env;
if (!ACCESS_TOKEN_SECRET || !REFRESH_TOKEN_SECRET) {
    throw new Error('Missing ACCESS_TOKEN_SECRET or REFRESH_TOKEN_SECRET in env');
}

//authorize role
export function authorizeRoles(...roles) {
    return (req, res, next) => {
        console.log(req.user.role);

        if (!roles.includes(req.user.role)) {
            return res.status(403).json({ message: "Forbidden" });
        }
        
        next();
    };
}

//authorizing accesstoken
export const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader?.split(' ')[1];

    console.log(token);
    if (!token) return res.sendStatus(401);

    jwt.verify(token, ACCESS_TOKEN_SECRET, (err, payload) => {
        if (err) {
            // detect expiration specifically
            console.log(err);
            if (err.name === 'TokenExpiredError') return res.sendStatus(401);
            return res.sendStatus(403);
          }
        
        req.user = payload;
        next();
    });
}