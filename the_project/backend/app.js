const express = require("express")
const imageRouter = require("./routes/image")
const systemRouter = require("./routes/system")
const todosRouter = require("./routes/todos")
const { pool } = require("./db")

const app = express()

app.get("/", (req, res) => res.sendStatus(isHealthy ? 200 : 500))

let isHealthy = true

app.get("/healthz", async (req, res) => {
    if (!isHealthy) {
        return res.status(500).json({ status: "unhealthy" })
    }
    try {
        await pool.query("SELECT 1")
        res.sendStatus(200).json({ status: "ok" })
    } catch (err) {
        res.sendStatus(500).json({ status: "database unavailable" })
    }
})

app.post("/break", (req, res) => {
    isHealthy = false
    res.sendStatus(200)
})

app.use(express.json())
app.use(imageRouter)
app.use(systemRouter)
app.use(todosRouter)

module.exports = app
