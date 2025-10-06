import { createPool } from "mysql2/promise";
import { config } from "dotenv";

config();

const connection = createPool({
  port: process.env.DB_PORT,
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  connectionLimit: 3,
  queueLimit: 0,
  waitForConnections: true,
});

export default connection;
