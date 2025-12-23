import { Router } from "express";
import {
  getComments,
  createComment,
  updateComment,
  deleteComment,
} from "./comments.controller";
import { authMiddleware } from "../../middleware/auth.middleware";

const router = Router();

router.get("/:postId", getComments);
router.post("/:postId", authMiddleware, createComment);
router.put("/:id", authMiddleware, updateComment);
router.delete("/:id", authMiddleware, deleteComment);

export default router;
