import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
} from "typeorm";
import { User } from "../auth/User.entity";
import { Like } from "../likes/Like.entity";
import { Comment } from "../comments/Comment.entity";

@Entity()
export class Post {
  @PrimaryGeneratedColumn()
  declare id: number;

  @Column()
  declare title: string;

  @Column("text")
  declare content: string;

  @ManyToOne(() => User, (user) => user.posts, { nullable: false })
  declare user: User;

  @OneToMany(() => Comment, (comment) => comment.post)
  declare comments: Comment[];

  @OneToMany(() => Like, (like) => like.post)
  declare likes: Like[];
}
