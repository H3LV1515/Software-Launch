import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

import AuthRepository from "./auth.repository.js";
import AppError from "../../errors/AppError.js";

class AuthService {

    async login(email, password) {
        
        const user = await AuthRepository.findByEmail(email);

        if (!user) {
            throw new AppError(401, "E-mail ou senha inválido.");
        }

        if (!user.isActive) {
            throw new AppError(403, "Usuário desativado.");
        }

        const passwordMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!passwordMatch) {
            throw new AppError(401, "E-mail ou senha inválido.");
        }

        await AuthRepository.updateLastLogin(user.id);

        const normalizedRole = String(user.role || "").toUpperCase() === "ADIMN"
            ? "ADMIN"
            : String(user.role || "").toUpperCase();

        const token = jwt.sign(
            {
                id: user.id,
                role: normalizedRole,
            },
            process.env.JWT_SECRET,
            {
                expiresIn: process.env.JWT_EXPIRES_IN || "1d",
            }
        );

        return {
            token,

            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: normalizedRole,
            },
        };
    }
}

export default new AuthService();