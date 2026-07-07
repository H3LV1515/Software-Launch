import { Router } from "express";
import SoftwareController from "../software/software.controller.js";
import { authenticate } from "../../middlewares/auth.middleware.js";
import { authorize } from "../../middlewares/authorization.middleware.js";
import { validate } from "../../middlewares/validate.middleware.js";
import {
    softwareCreateSchema,
    softwareUpdateSchema,
    idParamSchema,
    slugParamSchema,
} from "./software.validator.js";

const router = Router();

router.get("/", authenticate, SoftwareController.index);

router.get(
    "/slug/:slug",
    authenticate,
    validate(slugParamSchema, "params"),
    SoftwareController.showBySlug
);

router.get(
    "/:id",
    authenticate,
    validate(idParamSchema, "params"),
    SoftwareController.showById
);

router.post(
  "/",
    authorize("ADMIN", "ADIMN"),
    validate(softwareCreateSchema),
    SoftwareController.create
);

router.put(
    "/:id",
    authenticate,
    authorize("ADMIN", "ADIMN"),
    validate(idParamSchema, "params"),
    validate(softwareUpdateSchema),
    SoftwareController.update
);

router.delete(
    "/:id",
    authenticate,
    authorize("ADMIN", "ADIMN"),
    validate(idParamSchema, "params"),
    SoftwareController.delete
);

export default router;
