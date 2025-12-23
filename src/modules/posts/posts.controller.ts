import { Response } from "express";
import { AuthRequest } from "../../middleware/auth.middleware";
import {
  getAllPosts,
  createPost,
  updatePostService,
  deletePostService,
} from "./posts.service";

// GET all posts
export const getPosts = async (req: AuthRequest, res: Response) => {
  try {
    const posts = await getAllPosts();
    res.json(posts);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};

// ADD post (auth required)
export const addPost = async (req: AuthRequest, res: Response) => {
  const { title, content } = req.body;
  const userId = req.user?.id;

  try {
    if (!userId) throw new Error("Unauthorized");

    const post = await createPost(title, content, userId);
    res.status(201).json(post);
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
};

// UPDATE
export const updatePost = async (req: AuthRequest, res: Response) => {
  const postId = Number(req.params.id);
  const { title, content } = req.body;
  const user = req.user!;

  const post = await updatePostService(postId, title, content, user);
  res.json(post);
};

// DELETE
export const deletePost = async (req: AuthRequest, res: Response) => {
  const postId = Number(req.params.id);
  const user = req.user!;

  await deletePostService(postId, user);
  res.status(204).send();
};
