import { Router } from "express";
import { getLikes, createLike } from "./likes.controller";

const router = Router();

router.get("/:postId", getLikes);
router.post("/:postId", createLike);

export default router;
