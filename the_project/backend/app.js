const express = require("express")
const imageRouter = require("./routes/image")
const systemRouter = require("./routes/system")
const todosRouter = require("./routes/todos")

const app = express()

app.get("/", (req, res) => res.sendStatus(200))

app.use(express.json())
app.use(imageRouter)
app.use(systemRouter)
app.use(todosRouter)

module.exports = app
