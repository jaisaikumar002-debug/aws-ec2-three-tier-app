
const express = require("express");
const cors = require("cors");
const { Pool } = require("pg");

const app = express();

app.use(cors());
app.use(express.json());

const pool = new Pool({
    host: process.env.DB_HOST || "db",
    port: 5432,
    database: process.env.DB_NAME || "skillsdb",
    user: process.env.DB_USER || "admin",
    password: process.env.DB_PASSWORD
});

async function initializeDatabase() {
    await pool.query(`
        CREATE TABLE IF NOT EXISTS skills (
            id SERIAL PRIMARY KEY,
            name VARCHAR(100) UNIQUE NOT NULL
        )
    `);

    await pool.query(`
        INSERT INTO skills (name)
        VALUES ('AWS'), ('Docker'), ('Kubernetes'),
               ('Terraform'), ('Linux')
        ON CONFLICT (name) DO NOTHING
    `);
}

app.get("/", (req, res) => {
    res.send("Hello from Node.js Backend!");
});

app.get("/api/skills", async (req, res) => {
    try {
        const result = await pool.query(
            "SELECT * FROM skills ORDER BY id"
        );
        res.json(result.rows);
    } catch (error) {
        res.status(500).json({ error: "Database error" });
    }
});

app.post("/api/skills", async (req, res) => {
    try {
        const { name } = req.body;

        if (!name || !name.trim()) {
            return res.status(400).json({
                error: "Skill name is required"
            });
        }

        const result = await pool.query(
            "INSERT INTO skills (name) VALUES ($1) RETURNING *",
            [name.trim()]
        );

        res.status(201).json(result.rows[0]);
    } catch (error) {
        res.status(500).json({ error: "Unable to add skill" });
    }
});

const PORT = 80;

initializeDatabase()
    .then(() => {
        app.listen(PORT, "0.0.0.0", () => {
            console.log(`Backend running on port ${PORT}`);
        });
    })
    .catch(error => {
        console.error("Database initialization failed:", error);
        process.exit(1);
    });
