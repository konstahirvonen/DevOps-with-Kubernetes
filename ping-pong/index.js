const express = require("express")
const app = express()

app.use(express.json())

let counter = 0

app.get("/pingpong", (req, res) => {
    res.send(`pong ${counter}`)
    counter += 1
})

const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
})