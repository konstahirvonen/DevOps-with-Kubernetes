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
            return res.status(400).json({ error: "text is required" })
        }
        const result = await pool.query(
            "INSERT INTO todos (text) VALUES ($1) RETURNING id, text;",
            [text]
        )
        res.status(201).json(result.rows[0])
    } catch (err) {
        console.log("POST /todos ERROR", err)
        res.status(500).json({ error: "DB error" })
    }
})

module.exports = router
