const express = require("express")
const fs = require("fs")

const app = express()

const filePath = "/usr/src/app/files/output.txt"

app.get("/", (req, res) => {
    fs.readFile(filePath, "utf8", (err, data) => {
        if (err) {
            return res.status(503).send("Log file not ready yet")
        }
        res.type("text/plain").send(data)
    })
})

const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
}) 