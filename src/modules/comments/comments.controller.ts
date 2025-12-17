import { Request, Response } from "express";
import { getCommentsByPost, addComment } from "./comments.service";

export const getComments = async (req: Request, res: Response) => {
  const post_id = parseInt(req.params.postId);
  const comments = await getCommentsByPost(post_id);
  res.json(comments);
};

export const createComment = async (req: Request, res: Response) => {
  const post_id = parseInt(req.params.postId);
  const { user_id, text } = req.body;
  const comment = await addComment(post_id, user_id, text);
  res.status(201).json(comment);
};
