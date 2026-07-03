import { Router } from "express";
import UploadController from "./upload.controller.js";
import { authenticate } from "../../middlewares/auth.middleware.js";
import { authorize } from "../../middlewares/authorization.middleware.js";
import { upload } from "./upload.middleware.js";

const router = Router();

router.post(
  "/logo",
  authenticate,
  authorize("ADMIN"),
  upload.single("logo"),
  UploadController.uploadLogo
);

router.post(
  "/banner",
  authenticate,
  authorize("ADMIN"),
  upload.single("banner"),
  UploadController.uploadBanner
);

router.post(
  "/screenshots",
  authenticate,
  authorize("ADMIN"),
  upload.array("screenshots", 10),
  UploadController.uploadScreenshots
);

router.delete(
  "/",
  authenticate,
  authorize("ADMIN"),
  UploadController.deleteImage
);

export default router;
