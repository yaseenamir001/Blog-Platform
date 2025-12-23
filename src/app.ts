import express from "express";
import authRoutes from "./modules/auth/auth.routes";
import postsRoutes from "./modules/posts/posts.routes";
import commentsRoutes from "./modules/comments/comments.routes";
import likesRoutes from "./modules/likes/likes.routes";
import adminRoutes from "./modules/admin/admin.routes";

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Backend is running ");
});

// routes
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/posts", postsRoutes);
app.use("/api/v1/comments", commentsRoutes);
app.use("/api/v1/likes", likesRoutes);
app.use("/api/v1/admin", adminRoutes);

export default app;

// ToDo:
// mvc
// type orm
// user model and APIs
// auth
// autorization
// migrations
