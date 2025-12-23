import { Router } from "express";
import { authMiddleware } from "../../middleware/auth.middleware";
import { createAdmin } from "./admin.controller";

const router = Router();

router.post("/create-admin", authMiddleware, createAdmin);

export default router;
