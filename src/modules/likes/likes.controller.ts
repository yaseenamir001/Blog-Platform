import { Request, Response } from "express";
import { getLikesByPost, addLike } from "./likes.service";

export const getLikes = async (req: Request, res: Response) => {
  const post_id = parseInt(req.params.postId);
  const likes = await getLikesByPost(post_id);
  res.json(likes);
};

export const createLike = async (req: Request, res: Response) => {
  const post_id = parseInt(req.params.postId);
  const { user_id } = req.body;

  try {
    const like = await addLike(post_id, user_id);
    res.status(201).json(like);
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
};
