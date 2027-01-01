const express = require("express")
const app = express()
const pg = require("pg")

app.use(express.json())

const pool = new pg.Pool({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    database: process.env.DB_NAME,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
})

async function initDb() {
    await pool.query(`
        CREATE TABLE IF NOT EXISTS ping_pong (
            id INTEGER PRIMARY KEY,
            count INTEGER NOT NULL DEFAULT 0
        )
    `)
}

app.get("/healthz", async (req, res) => {
    try {
        await pool.query("SELECT 1")
        res.sendStatus(200)
    } catch (err) {
        res.sendStatus(500)
    }
})

app.get("/", async (req, res) => {
    const result = await pool.query(`
            INSERT INTO ping_pong (id, count)
            values (1, 1)
            ON CONFLICT (id) DO UPDATE
            SET count = ping_pong.count + 1
            RETURNING count;
        `)
    res.send(`pong ${result.rows[0].count}`)
})

app.get("/pings", async (req, res) => {
    const result = await pool.query(`
        SELECT count FROM ping_pong WHERE id = 1;
    `)
    const counter = result.rows[0]?.count ?? 0
    res.json({ counter })
})

const PORT = process.env.PORT || 3000

async function start() {
    try {
        await initDb()
        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`)
        })
    } catch (err) {
        console.log("Database error")
        process.exit(1)
    }
}

start()