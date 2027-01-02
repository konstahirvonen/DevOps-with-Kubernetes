const express = require("express")
const { pool } = require("../db")

const router = express.Router()

router.get("/todos", async (req, res) => {
    try {
        const result = await pool.query(
            "SELECT id, text, done FROM todos ORDER BY id;")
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
            "INSERT INTO todos (text) VALUES ($1) RETURNING id, text, done;",
            [text]
        )
        res.status(201).json(result.rows[0])
        console.log("New todo added:", text)
    } catch (err) {
        console.log("POST /todos ERROR", err)
        res.status(500).json({ error: "DB error" })
    }
})

router.put("/todos/:id", async (req, res) => {
    try {
        const id = Number (req.params.id)
        const { done } = req.body

        const result = await pool.query(
            "UPDATE todos SET done = $1 WHERE id = $2 RETURNING id, text, done;",
            [done, id]
        )

        if (result.rowCount === 0) {
            return res.status(404).json({ error: "todo not found" })
        }

        res.json(result.rows[0])
    } catch (err) {
        console.log("PUT /todos/:id ERROR", err)
        res.status(500).json({ error: "DB error" })
    }
})

module.exports = router
