import { Request, Response } from "express";
import { getAllPosts, createPost } from "./posts.service";

export const getPosts = async (req: Request, res: Response) => {
  const posts = await getAllPosts();
  res.json(posts);
};

export const addPost = async (req: Request, res: Response) => {
  const { title, content, user_id } = req.body;
  const post = await createPost(title, content, user_id);
  res.status(201).json(post);
};
