import { Response } from "express";
import { AuthRequest } from "../../middleware/auth.middleware";
import {
  getCommentsByPost,
  addComment,
  updateCommentService,
  deleteCommentService,
} from "./comments.service";

// GET comments of a post (public)
export const getComments = async (req: AuthRequest, res: Response) => {
  const postId = Number(req.params.postId);
  const comments = await getCommentsByPost(postId);
  res.json(comments);
};

// ADD comment (protected)
export const createComment = async (req: AuthRequest, res: Response) => {
  const postId = Number(req.params.postId);
  const { text } = req.body;

  if (!req.user) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  const comment = await addComment(postId, req.user.id, text);
  res.status(201).json(comment);
};

// UPDATE comment
export const updateComment = async (req: AuthRequest, res: Response) => {
  const commentId = Number(req.params.id);
  const { text } = req.body;
  const user = req.user!;

  const comment = await updateCommentService(commentId, text, user);
  res.json(comment);
};

// DELETE comment
export const deleteComment = async (req: AuthRequest, res: Response) => {
  const commentId = Number(req.params.id);
  const user = req.user!;

  await deleteCommentService(commentId, user);
  res.status(204).send();
};
