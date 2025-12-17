import pool from "../../config/db";

export const getAllPosts = async () => {
  const res = await pool.query("SELECT * FROM posts");
  return res.rows;
};

export const createPost = async (
  title: string,
  content: string,
  user_id: number
) => {
  const res = await pool.query(
    "INSERT INTO posts (title, content, user_id) VALUES ($1, $2, $3) RETURNING *",
    [title, content, user_id]
  );
  return res.rows[0];
};
//hello
