import { Router } from "express";
import { getPosts, addPost, updatePost, deletePost } from "./posts.controller";
import { authMiddleware } from "../../middleware/auth.middleware";

const router = Router();

router.get("/", getPosts);
router.post("/", authMiddleware, addPost);
router.put("/:id", authMiddleware, updatePost);
router.delete("/:id", authMiddleware, deletePost);

export default router;
