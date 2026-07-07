import { Router } from "express";
import DashboardController from "./dashboard.controller.js";
import { authenticate } from "../../middlewares/auth.middleware.js";
import { authorize } from "../../middlewares/authorization.middleware.js";

const router = Router();

router.get(
  "/",
  authenticate,
  authorize("ADMIN", "ADIMN"),
  DashboardController.index
);

export default router;
