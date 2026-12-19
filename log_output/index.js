const express = require("express")
const fs = require("fs")

const app = express()

const filePath = "/usr/src/app/files/output.txt"
const filePathCounter = "/usr/src/app/files/counter.txt"

app.get("/", async (req, res) => {
    try {
        const logData = await fs.promises.readFile(filePath, "utf8")
    
        let counter = "0"
        try {
            const counterData = await fs.promises.readFile(filePathCounter, "utf8")
            const trimmed = counterData.trim()
            if (trimmed !== "") {
                counter = trimmed
            }
        } catch (err) {
            if (err.code != "ENOENT"){
                throw err
            }
        }
        res.type("text/plain").send(`${logData.trim()}\nPing / Pongs: ${counter}`)
    } catch (err) {
        if (err) {
            return res.status(503).send("File not ready yet")
        }
        res.status(503).send("Failed to read files")
    }
})

const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
}) 