import { Router } from "express";
import { getLikes, createLike, deleteLike } from "./likes.controller";
import { authMiddleware } from "../../middleware/auth.middleware";

const router = Router();

router.get("/:postId", getLikes);
router.post("/:postId", authMiddleware, createLike);
router.delete("/:postId", authMiddleware, deleteLike);

export default router;
