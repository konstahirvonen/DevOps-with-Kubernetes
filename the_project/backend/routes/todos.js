const express = require("express")

const router = express.Router()
let todos = [
    { text: "Learn kubernetes" },
    { text: "Deploy application to cluster" },
    { text: "Configure persistent volumes" },
]

router.get("/todos", (req, res) => {
    res.json(todos)
})

router.post("/todos", (req, res) => {
    const text = req.body.text
    if (!text) {
        return res.status(400).json({ error: "text is required" })
    }

    const newTodo = { text }
    todos.push(newTodo)
    res.status(200).json(newTodo)
})

module.exports = router
