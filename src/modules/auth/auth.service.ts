// import pool from "../../config/db";
// import bcrypt from "bcryptjs";
// import jwt from "jsonwebtoken";

// const JWT_SECRET = "your_jwt_secret";

// export const registerUser = async (
//   name: string,
//   email: string,
//   password: string
// ) => {
//   // check if user exists
//   const userExists = await pool.query("SELECT * FROM users WHERE email=$1", [
//     email,
//   ]);
//   if (userExists.rows.length > 0) throw new Error("User already exists");

//   // hash password
//   const hashedPassword = await bcrypt.hash(password, 10);

//   // insert user
//   const result = await pool.query(
//     "INSERT INTO users (name, email, password) VALUES ($1,$2,$3) RETURNING id, name, email, role",
//     [name, email, hashedPassword]
//   );

//   return result.rows[0];
// };

// export const loginUser = async (email: string, password: string) => {
//   const user = await pool.query("SELECT * FROM users WHERE email=$1", [email]);
//   if (user.rows.length === 0) throw new Error("Invalid credentials");

//   const isMatch = await bcrypt.compare(password, user.rows[0].password);
//   if (!isMatch) throw new Error("Invalid credentials");

//   // generate token
//   const token = jwt.sign(
//     { id: user.rows[0].id, role: user.rows[0].role },
//     JWT_SECRET,
//     { expiresIn: "1d" }
//   );

//   return {
//     token,
//     user: {
//       id: user.rows[0].id,
//       name: user.rows[0].name,
//       email: user.rows[0].email,
//       role: user.rows[0].role,
//     },
//   };
// };
import pool from "../../config/db";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const JWT_SECRET = "your_jwt_secret"; // future me .env file me rakho

export const registerUser = async (
  name: string,
  email: string,
  password: string
) => {
  // check if user already exists
  const userExists = await pool.query("SELECT * FROM users WHERE email=$1", [
    email,
  ]);
  if (userExists.rows.length > 0) throw new Error("User already exists");

  // hash password
  const hashedPassword = await bcrypt.hash(password, 10);

  // insert user
  const result = await pool.query(
    "INSERT INTO users (name, email, password, role) VALUES ($1,$2,$3,'user') RETURNING id, name, email, role",
    [name, email, hashedPassword]
  );

  return result.rows[0];
};

export const loginUser = async (email: string, password: string) => {
  const user = await pool.query("SELECT * FROM users WHERE email=$1", [email]);
  if (user.rows.length === 0) throw new Error("Invalid credentials");

  const isMatch = await bcrypt.compare(password, user.rows[0].password);
  if (!isMatch) throw new Error("Invalid credentials");

  const token = jwt.sign(
    { id: user.rows[0].id, role: user.rows[0].role },
    JWT_SECRET,
    { expiresIn: "1d" }
  );

  return {
    token,
    user: {
      id: user.rows[0].id,
      name: user.rows[0].name,
      email: user.rows[0].email,
      role: user.rows[0].role,
    },
  };
};
