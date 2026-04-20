const { Pool } = require("pg");

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "stock",
  password: "fungai@2023",
  port: 5432,
});

module.exports = pool;