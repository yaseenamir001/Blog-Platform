import { Response } from "express";
import { AuthRequest } from "../../middleware/auth.middleware";
import { getLikesByPost, addLike, removeLike } from "./likes.service";

// GET likes of a post
export const getLikes = async (req: AuthRequest, res: Response) => {
  try {
    const postId = Number(req.params.postId);

    if (isNaN(postId)) {
      return res.status(400).json({ message: "Invalid post id" });
    }

    const likes = await getLikesByPost(postId);
    res.status(200).json(likes);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

// ADD like to a post (auth required)
export const createLike = async (req: AuthRequest, res: Response) => {
  try {
    const postId = Number(req.params.postId);
    const userId = req.user?.id;

    if (isNaN(postId) || !userId) {
      return res
        .status(400)
        .json({ message: "PostId missing or unauthorized" });
    }

    const like = await addLike(postId, userId);
    res.status(201).json(like);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

// Delete Like
export const deleteLike = async (req: AuthRequest, res: Response) => {
  try {
    const postId = Number(req.params.postId);
    const userId = req.user?.id;

    if (!userId || isNaN(postId)) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    await removeLike(postId, userId);
    res.status(204).send();
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};
