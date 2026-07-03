import jwt from "jsonwebtoken";

export function authenticate(req, res, next) {

    const authHeader = req.headers.authorization;

    if (!authHeader) {
            return res.status(401).json({
                success: false,
                message: "Token não informado."
            });
    }

    const [, token] = authHeader.split(" ");

    try {
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );
        const normalizedRole = String(decoded.role || "").toUpperCase();
        req.user = {
            ...decoded,
            role: normalizedRole === "ADIMN" ? "ADMIN" : normalizedRole,
        };
        next();
    } catch {
        return res.status(401).json({
            success: false,
            message: "token invalido"
        });
    }
}