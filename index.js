const express = require("express");
const { Pool } = require("pg");

const app = express();
const port = 3000;

const pool = new Pool({
  host: "localhost",   // later changed to k8s service
  user: "postgres",
  password: "postgres",
  database: "testdb",
  port: 5432
});

app.get("/", async (req, res) => {
  try {
    const result = await pool.query("SELECT NOW()");
    res.send("Node.js App Running 🚀 DB Time: " + result.rows[0].now);
  } catch (err) {
    res.status(500).send(err.message);
  }
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});

