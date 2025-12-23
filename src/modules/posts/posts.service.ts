import { AppDataSource } from "../../config/data-source";
import { User } from "../auth/User.entity";
import { Post } from "./Post.entity";

const postRepo = AppDataSource.getRepository(Post);
const userRepo = AppDataSource.getRepository(User);

export const getAllPosts = async () => {
  return await postRepo.find({
    relations: ["user"],
  });
};

export const createPost = async (
  title: string,
  content: string,
  userId: number
) => {
  const user = await userRepo.findOneBy({ id: userId });
  if (!user) throw new Error("User not found");

  const post = postRepo.create({
    title,
    content,
    user,
  });

  return await postRepo.save(post);
};

export const updatePostService = async (
  postId: number,
  title: string,
  content: string,
  user: { id: number; role: string }
) => {
  const post = await postRepo.findOne({
    where: { id: postId },
    relations: ["user"],
  });

  if (!post) throw new Error("Post not found");

  // AUTHORIZATION
  if (post.user.id !== user.id && user.role !== "admin") {
    throw new Error("Forbidden: You cannot edit this post");
  }

  post.title = title ?? post.title;
  post.content = content ?? post.content;

  return await postRepo.save(post);
};

export const deletePostService = async (
  postId: number,
  user: { id: number; role: string }
) => {
  const post = await postRepo.findOne({
    where: { id: postId },
    relations: ["user"],
  });

  if (!post) throw new Error("Post not found");

  if (post.user.id !== user.id && user.role !== "admin") {
    throw new Error("Forbidden: You cannot delete this post");
  }

  await postRepo.remove(post);
};
