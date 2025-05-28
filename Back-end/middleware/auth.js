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

// for routes that also serve public content
export const optionalAuthenticateToken = (req, _, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader?.split(' ')[1];

    console.log(authHeader, token);
    console.log('hi token', token);

    if (!token) {
        req.user = null;
        return next();
    }

    jwt.verify(token, ACCESS_TOKEN_SECRET, (err, payload) => {
        if (err) {
            console.error("JWT VERIFY ERROR:", err);
            req.user = null;
        } else {
            console.error("JWT PAYLOAD:", payload);
            req.user = payload;
        }

        console.log(next);
        next();
    });
    
};

export function optionalAuthorizeRoles(...roles) {
    return (req, res, next) => {
        // if user is not logged in, just continue (optional access)
        if (!req.user) return next();
    
        // if user is logged in but doesn't have required role
        if (!roles.includes(req.user.role)) {
            return res.status(403).json({ message: "Forbidden: insufficient role" });
        }
    
        next();
    };
}
  
export const requireResearcher = [authenticateToken, authorizeRoles('researcher')];
