const { Pool } = require("pg");

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "online_food_ordering",
  password: "12345",   // <-- change this
  port: 5432,
});

module.exports = pool;