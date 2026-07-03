import { Router } from "express";
import AunthController from "./aunth.controller.js";
import { validate } from "../../middlewares/validate.middleware.js";
import { loginSchema } from "./auth.validator.js";

const router = Router();

router.post(
    "/login",
    validate(loginSchema),
    AunthController.login
);

export default router;