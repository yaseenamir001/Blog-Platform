import { Pool } from "pg";

const pool = new Pool({
  user: "postgres", // PostgreSQL ka username
  host: "localhost",
  database: "blogdb", // jo DB create kiya
  password: "password", // PostgreSQL password
  port: 5432,
});

export default pool;
