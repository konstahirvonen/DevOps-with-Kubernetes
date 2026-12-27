const express = require("express")
const { pool } = require("../db")

const router = express.Router()

router.get("/todos", async (req, res) => {
    try {
        const result = await pool.query(
            "SELECT id, text FROM todos ORDER BY id;")
            res.json(result.rows)
    } catch (err) {
        console.log("Get /todos ERROR", err)
        res.status(500).json({ error: "DB error" })
    }
})

router.post("/todos", async (req, res) => {
    try {
        const text = req.body.text
        if (!text) {
            console.log("REJECTED: Text is required")
            return res.status(400).json({ error: "text is required" })
        }
        if (text.length > 140) {
            console.log(`REJECTED: todo is ${text.length} characters (max 140):`, JSON.stringify(text))
            return res.status(400).json({ error: "text is over 140 characters" })
        }
        const result = await pool.query(
            "INSERT INTO todos (text) VALUES ($1) RETURNING id, text;",
            [text]
        )
        res.status(201).json(result.rows[0])
        console.log("New todo added:", text)
    } catch (err) {
        console.log("POST /todos ERROR", err)
        res.status(500).json({ error: "DB error" })
    }
})

module.exports = router
