import { Router } from "express";
import { getComments, createComment } from "./comments.controller";

const router = Router();

router.get("/:postId", getComments);
router.post("/:postId", createComment);

export default router;
