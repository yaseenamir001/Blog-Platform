import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from "typeorm";
import { Comment } from "../comments/Comment.entity";
import { Like } from "../likes/Like.entity";
import { Post } from "../posts/Post.entity";

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  declare id: number;

  @Column()
  declare name: string;

  @Column({ unique: true })
  declare email: string;

  @Column()
  declare password: string;

  @Column({ default: "user" })
  declare role: string;

  @OneToMany(() => Post, (post) => post.user)
  declare posts: Post[];

  @OneToMany(() => Comment, (comment) => comment.user)
  declare comments: Comment[];

  @OneToMany(() => Like, (like) => like.user)
  declare likes: Like[];
}
