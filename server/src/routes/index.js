import { Router } from "express";
import { authRoutes } from "../modules/auth/index.js";
import { SoftwareRouter as softwareRoutes } from "../modules/software/index.js";
import { uploadRoutes } from "../modules/upload/index.js";

const router = Router();

router.use("/auth", authRoutes);
router.use("/software", softwareRoutes);
router.use("/upload", uploadRoutes);

export default router;