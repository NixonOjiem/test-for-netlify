require("dotenv").config();
const express = require("express");
const mysql = require("mysql2/promise");
const cors = require("cors");

const app = express();
app.use(cors({ origin: "https://my-app-netlify" })); // allow Netlify domain to access your API

// create a connection pool
const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
});

// simple GET endpoint
app.get("/api/items", async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT id, name FROM items");
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  }
});

app.get("/", async (req, res) => {
  res.send("Server running on port 7000");
});

const PORT = process.env.PORT || 7000;
app.listen(PORT, () => console.log(`API listening on port ${PORT}`));
