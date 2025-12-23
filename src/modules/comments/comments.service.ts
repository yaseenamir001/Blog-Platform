import { AppDataSource } from "../../config/data-source";
import { Comment } from "./Comment.entity";
import { User } from "../auth/User.entity";
import { Post } from "../posts/Post.entity";

const commentRepo = AppDataSource.getRepository(Comment);
const userRepo = AppDataSource.getRepository(User);
const postRepo = AppDataSource.getRepository(Post);

// GET comments of a post
export const getCommentsByPost = async (postId: number) => {
  return await commentRepo.find({
    where: { post: { id: postId } },
    relations: ["user"],
  });
};

// ADD comment
export const addComment = async (
  postId: number,
  userId: number,
  text: string
) => {
  const user = await userRepo.findOneBy({ id: userId });
  const post = await postRepo.findOneBy({ id: postId });

  if (!user || !post) throw new Error("User or Post not found");

  const comment = commentRepo.create({ text, user, post });
  return await commentRepo.save(comment);
};

// UPDATE comment
export const updateCommentService = async (
  commentId: number,
  text: string,
  user: { id: number; role: string }
) => {
  const comment = await commentRepo.findOne({
    where: { id: commentId },
    relations: ["user"],
  });

  if (!comment) throw new Error("Comment not found");

  // AUTHORIZATION
  if (comment.user.id !== user.id && user.role !== "admin") {
    throw new Error("Forbidden: You cannot edit this comment");
  }

  comment.text = text ?? comment.text;
  return await commentRepo.save(comment);
};

// DELETE comment
export const deleteCommentService = async (
  commentId: number,
  user: { id: number; role: string }
) => {
  const comment = await commentRepo.findOne({
    where: { id: commentId },
    relations: ["user"],
  });

  if (!comment) throw new Error("Comment not found");

  if (comment.user.id !== user.id && user.role !== "admin") {
    throw new Error("Forbidden: You cannot delete this comment");
  }

  await commentRepo.remove(comment);
};
