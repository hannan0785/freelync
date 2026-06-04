const express = require("express");
const cors = require("cors");
const { Pool } = require("pg");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 8080;

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.DATABASE_URL ? { rejectUnauthorized: false } : false
});

async function initDatabase() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS jobs (
      id SERIAL PRIMARY KEY,
      title VARCHAR(150) NOT NULL,
      description TEXT NOT NULL,
      budget NUMERIC(10,2) NOT NULL,
      deadline VARCHAR(50) NOT NULL,
      category VARCHAR(80) NOT NULL,
      status VARCHAR(30) DEFAULT 'open',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `);
}

app.get("/", (req, res) => {
  res.json({ message: "Freelync backend is running" });
});

app.get("/health", (req, res) => {
  res.json({ status: "ok", app: "Freelync Backend" });
});

app.get("/api/db-test", async (req, res) => {
  try {
    const result = await pool.query("SELECT NOW()");
    res.json({
      message: "Database connected successfully",
      time: result.rows[0].now
    });
  } catch (error) {
    res.status(500).json({
      message: "Database connection failed",
      error: error.message
    });
  }
});

app.get("/api/jobs", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM jobs ORDER BY id DESC");
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post("/api/seed", async (req, res) => {
  try {
    await pool.query(`
      INSERT INTO jobs (title, description, budget, deadline, category)
      VALUES
      ('Logo Design Needed', 'Need a modern logo for a startup brand.', 20, '3 Days', 'Design'),
      ('React Native App Fix', 'Fix UI bugs in a mobile app.', 80, '5 Days', 'Development'),
      ('Content Writer Needed', 'Write SEO-friendly website content.', 40, '2 Days', 'Writing');
    `);

    res.json({ message: "Seed data inserted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(PORT, async () => {
  console.log(`Freelync backend running on port ${PORT}`);

  try {
    await initDatabase();
    console.log("Database connected and jobs table ready");
  } catch (error) {
    console.error("Database initialization failed:", error.message);
  }
});