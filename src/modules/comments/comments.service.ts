import pool from "../../config/db";

export const getCommentsByPost = async (post_id: number) => {
  const res = await pool.query("SELECT * FROM comments WHERE post_id=$1", [
    post_id,
  ]);
  return res.rows;
};

export const addComment = async (
  post_id: number,
  user_id: number,
  text: string
) => {
  const res = await pool.query(
    "INSERT INTO comments (post_id, user_id, text) VALUES ($1,$2,$3) RETURNING *",
    [post_id, user_id, text]
  );
  return res.rows[0];
};
