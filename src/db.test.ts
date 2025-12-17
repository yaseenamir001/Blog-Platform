import pool from "./config/db";

const testDB = async () => {
  try {
    const res = await pool.query("SELECT NOW()");
    console.log("DB connected:", res.rows[0]);
  } catch (err) {
    console.error("DB connection error:", err);
  } finally {
    pool.end(); // connection close
  }
};

testDB();
