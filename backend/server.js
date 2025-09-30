require("dotenv").config();
const express = require("express");
const mysql = require("mysql2/promise");
const cors = require("cors");

const app = express();
app.use(cors({ origin: "*" })); // allow Netlify domain to access your API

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
app.get("/api/products", async (req, res) => {
  try {
    const [rows] = await pool.query(
      "SELECT id, name, category, price, in_stock FROM products"
    );
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  }
});

app.get("/", async (req, res) => {
  res.send("Server running on port 7000");
});

app.get("/api/db-check", async (req, res) => {
  try {
    const connection = await pool.getConnection();
    await connection.ping(); // sends a ping to confirm connection
    connection.release();
    res.json({ status: "Connected to database" });
  } catch (err) {
    console.error("Database connection failed:", err);
    res
      .status(500)
      .json({ status: "Database connection failed", error: err.message });
  }
});

const PORT = process.env.PORT || 7000;
app.listen(PORT, () => console.log(`API listening on port ${PORT}`));
