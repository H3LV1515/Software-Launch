import { Router } from "express";
import { authRoutes } from "../modules/auth/index.js";
import { SoftwareRouter as softwareRoutes } from "../modules/software/index.js";
import { uploadRoutes } from "../modules/upload/index.js";
import { dashboardRoutes } from "../modules/dashboard/index.js";

const router = Router();

router.use("/auth", authRoutes);
router.use("/software", softwareRoutes);
router.use("/upload", uploadRoutes);
router.use("/dashboard", dashboardRoutes);

export default router;