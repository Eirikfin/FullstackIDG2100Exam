export function authorizeRoles(...roles) {
    return (req, res, next) => {
        if (!roles.includes(req.user.role)) {
            return res.status(403).json({ message: "Forbidden" });
        }
        next();
    };
}

export function authenticateToken(req, res, next) {
    const authHeader = req.headers['authorization'];
    const token = authHeader?.split(' ')[1];
    if (!token)
        return res.sendStatus(401);

    jwt.verify(token, ACCESS_TOKEN_SECRET, (err, payload) => {
        if (err)
            return res.sendStatus(403);
        req.user = payload;
        next();
    });
}