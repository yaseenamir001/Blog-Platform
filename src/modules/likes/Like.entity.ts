import { Entity, PrimaryGeneratedColumn, ManyToOne, Unique } from "typeorm";
import { User } from "../auth/User.entity";
import { Post } from "../posts/Post.entity";

@Entity()
@Unique(["user", "post"])
export class Like {
  @PrimaryGeneratedColumn()
  declare id: number;

  @ManyToOne(() => User, (user) => user.likes, { nullable: false })
  declare user: User;

  @ManyToOne(() => Post, (post) => post.likes, { nullable: false })
  declare post: Post;
}
