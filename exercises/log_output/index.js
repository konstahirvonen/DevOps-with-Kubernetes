const express = require("express")
const fs = require("fs")
const path = require("path")

const app = express()

const filePath = "/usr/src/app/files/output.txt"
const PINGPONG_URL = "http://ping-pong-svc:80/pings"
const configFilePath = path.join("/etc/config", "information.txt")
const message = process.env.MESSAGE

app.get("/", async (req, res) => {
    let logData = ""
    
    try {
        logData = await fs.promises.readFile(filePath, "utf8")
    } catch (err) {
        if (err) {
            return res.status(503).send("File not ready yet")
        }
    }

    let configContent = ""
    try {
        configContent = fs.readFileSync(configFilePath, "utf8")
    } catch (err) {
        if (err) {
            return res.status(503).send("File not ready yet")
        }
    }

    let counter = 0
    try {
        const response = await fetch(PINGPONG_URL)
        if (response.ok) {
            const data = await response.json()
            counter = data.counter ?? 0
            }
        } catch (err) {
            console.log("Failed to fecth pingpong counter:")
        }
    res.type("text/plain").send(`file content: ${configContent}\n env variable: MESSAGE=${message}\n${logData.trim()}\nPing / Pongs: ${counter}`)
})

app.get("/healthz", async (req, res) => {
    try {
        const response = await fetch(PINGPONG_URL, { signal: AbortSignal.timeout(2000) })
        if (!response.ok) return res.sendStatus(500)
        res.sendStatus(200)
    } catch (err) {
        res.sendStatus(500)
    }
})

const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
}) 