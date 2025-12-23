import { AppDataSource } from "../../config/data-source";
import { Like } from "./Like.entity";
import { User } from "../auth/User.entity";
import { Post } from "../posts/Post.entity";

const likeRepo = AppDataSource.getRepository(Like);
const userRepo = AppDataSource.getRepository(User);
const postRepo = AppDataSource.getRepository(Post);

export const getLikesByPost = async (postId: number) => {
  return await likeRepo.find({
    where: { post: { id: postId } },
    relations: ["user"],
  });
};

export const addLike = async (postId: number, userId: number) => {
  const user = await userRepo.findOneBy({ id: userId });
  const post = await postRepo.findOneBy({ id: postId });

  if (!user || !post) throw new Error("User or Post not found");

  const exists = await likeRepo.findOne({
    where: {
      user: { id: userId },
      post: { id: postId },
    },
  });

  if (exists) throw new Error("Already liked");

  const like = likeRepo.create({ user, post });
  return await likeRepo.save(like);
};

export const removeLike = async (postId: number, userId: number) => {
  const like = await likeRepo.findOne({
    where: {
      post: { id: postId },
      user: { id: userId },
    },
    relations: ["user"],
  });

  if (!like) throw new Error("Like not found");

  await likeRepo.remove(like);
};
