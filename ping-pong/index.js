const express = require("express")
const app = express()

app.use(express.json())

let counter = 0

app.get("/pingpong", (req, res) => {
    counter += 1
    res.send(`pong ${counter}`)
})

app.get("/pings", (req, res) => {
    res.json({ counter })
})

const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
})