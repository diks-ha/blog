import jwt from "jsonwebtoken";

// Authentication middleware: verifies JWT and adds `req.user`.
export default function auth(req, res, next) {
    try {
        const authHeader = req.headers.authorization || req.cookies?.token;
        if (!authHeader) return res.status(401).json({ message: "No token provided" });

        // support "Bearer <token>" or raw token
        const token = authHeader.startsWith("Bearer ") ? authHeader.split(" ")[1] : authHeader;
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded; // decoded should contain id, name, email when token was issued
        next();
    } catch (err) {
        return res.status(401).json({ message: "Invalid or expired token" });
    }
}
