import AuthService from "./auth.service.js";

class AuthController {
    async login(req, res, next) {
        try {
            console.log('AuthController.login body:', req.body);
            const { email, password } = req.body;

            const result = await AuthService.login(email, password);

            return res.status(200).json({
                success: true,
                ...result,
            });
        } catch (error) {
            console.error('AuthController.login error:', error);
            return next(error);
        }
    }
}

export default new AuthController();
