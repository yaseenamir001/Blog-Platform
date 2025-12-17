import pool from "../../config/db";

export const getLikesByPost = async (post_id: number) => {
  const res = await pool.query("SELECT * FROM likes WHERE post_id=$1", [
    post_id,
  ]);
  return res.rows;
};

export const addLike = async (post_id: number, user_id: number) => {
  const exists = await pool.query(
    "SELECT * FROM likes WHERE post_id=$1 AND user_id=$2",
    [post_id, user_id]
  );
  if (exists.rows.length > 0) throw new Error("Already liked");

  const res = await pool.query(
    "INSERT INTO likes (post_id, user_id) VALUES ($1,$2) RETURNING *",
    [post_id, user_id]
  );
  return res.rows[0];
};
