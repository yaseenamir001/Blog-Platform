import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from "typeorm";
import { User } from "../auth/User.entity";
import { Post } from "../posts/Post.entity";

@Entity()
export class Comment {
  @PrimaryGeneratedColumn()
  declare id: number;

  @Column("text")
  declare text: string;

  @ManyToOne(() => User, (user) => user.comments, { nullable: false })
  declare user: User;

  @ManyToOne(() => Post, (post) => post.comments, { nullable: false })
  declare post: Post;
}
