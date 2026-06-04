const express = require("express");
const cors = require("cors");
const { Pool } = require("pg");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

const pool = new Pool({
  connectionString: process.env.DATABASE_URL
});

async function initDatabase() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
      email VARCHAR(150) UNIQUE NOT NULL,
      role VARCHAR(30) NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `);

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

  await pool.query(`
    CREATE TABLE IF NOT EXISTS proposals (
      id SERIAL PRIMARY KEY,
      job_id INTEGER REFERENCES jobs(id) ON DELETE CASCADE,
      freelancer_name VARCHAR(100) NOT NULL,
      bid_amount NUMERIC(10,2) NOT NULL,
      delivery_time VARCHAR(50) NOT NULL,
      cover_letter TEXT NOT NULL,
      status VARCHAR(30) DEFAULT 'pending',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS messages (
      id SERIAL PRIMARY KEY,
      sender_name VARCHAR(100) NOT NULL,
      receiver_name VARCHAR(100) NOT NULL,
      content TEXT NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS reviews (
      id SERIAL PRIMARY KEY,
      reviewer_name VARCHAR(100) NOT NULL,
      reviewee_name VARCHAR(100) NOT NULL,
      rating INTEGER CHECK (rating >= 1 AND rating <= 5),
      comment TEXT,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `);
}

app.get("/", (req, res) => {
  res.json({
    message: "Freelync backend is running"
  });
});

app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    app: "Freelync Backend"
  });
});

app.get("/api/jobs", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM jobs ORDER BY id DESC");
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post("/api/jobs", async (req, res) => {
  try {
    const { title, description, budget, deadline, category } = req.body;

    const result = await pool.query(
      `INSERT INTO jobs (title, description, budget, deadline, category)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [title, description, budget, deadline, category]
    );

    res.status(201).json({
      message: "Job created successfully",
      job: result.rows[0]
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post("/api/proposals", async (req, res) => {
  try {
    const { job_id, freelancer_name, bid_amount, delivery_time, cover_letter } = req.body;

    const result = await pool.query(
      `INSERT INTO proposals (job_id, freelancer_name, bid_amount, delivery_time, cover_letter)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [job_id, freelancer_name, bid_amount, delivery_time, cover_letter]
    );

    res.status(201).json({
      message: "Proposal submitted successfully",
      proposal: result.rows[0]
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get("/api/proposals", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM proposals ORDER BY id DESC");
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post("/api/messages", async (req, res) => {
  try {
    const { sender_name, receiver_name, content } = req.body;

    const result = await pool.query(
      `INSERT INTO messages (sender_name, receiver_name, content)
       VALUES ($1, $2, $3)
       RETURNING *`,
      [sender_name, receiver_name, content]
    );

    res.status(201).json({
      message: "Message sent successfully",
      data: result.rows[0]
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get("/api/messages", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM messages ORDER BY id ASC");
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post("/api/reviews", async (req, res) => {
  try {
    const { reviewer_name, reviewee_name, rating, comment } = req.body;

    const result = await pool.query(
      `INSERT INTO reviews (reviewer_name, reviewee_name, rating, comment)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [reviewer_name, reviewee_name, rating, comment]
    );

    res.status(201).json({
      message: "Review added successfully",
      review: result.rows[0]
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get("/api/reviews", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM reviews ORDER BY id DESC");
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
      ('Content Writer Needed', 'Write SEO-friendly website content.', 40, '2 Days', 'Writing')
      ON CONFLICT DO NOTHING;
    `);

    res.json({ message: "Seed data inserted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, async () => {
  console.log(`Freelync backend running on port ${PORT}`);

  try {
    await initDatabase();
    console.log("Database connected and tables created");
  } catch (error) {
    console.error("Database initialization failed:", error.message);
  }
});