import { Router } from "express";
import SoftwareController from "../software/software.controller.js";
import { authenticate } from "../../middlewares/auth.middleware.js";
import { authorize } from "../../middlewares/authorization.middleware.js";

const router = Router();

router.get(
    "/",

    authenticate,

    authorize("ADMIN"),

    SoftwareController.index
);

/*router.post(
    "/",

    authenticate,

    authorize("ADMIN"),

    SoftwareController.create
);*/

export default router;