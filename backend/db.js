const { Pool } = require("pg");
require("dotenv").config();

const pool = new Pool({
  user: "postgres",
  password: "1234",
  host: "localhost",
  database: "postgres", // ✅ Укажи имя своей БД
  port: 5432, // ✅ стандартный порт PostgreSQL
});

module.exports = pool;
