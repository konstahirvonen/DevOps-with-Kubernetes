const express = require("express")
const app = express()

const fs = require("fs")
const path = require("path")

app.use(express.json())

const filePath = "/usr/src/app/files/counter.txt"

fs.mkdirSync(path.dirname(filePath), { recursive: true })

let counter = 0

const write = () => {
    fs.writeFileSync(filePath, `${counter += 1}`)
}

app.get("/pingpong", (req, res) => {
    write()
    res.send(`pong ${counter}`)
})

const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
})