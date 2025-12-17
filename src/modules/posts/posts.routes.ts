import { Router } from "express";
import { getPosts, addPost } from "./posts.controller";

const router = Router();

router.get("/", getPosts);
router.post("/", addPost);

export default router;
