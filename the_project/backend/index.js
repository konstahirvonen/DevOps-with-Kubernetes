require("dotenv").config()
const express = require("express")
const fs = require("fs")
const path = require("path")
const app = express()

const imagePath = path.join("./data", "image.jpg")
const tenMinutes = 10 * 60 * 1000
let refresh = false

fs.mkdirSync(path.dirname(imagePath), { recursive: true })

async function fetchImage() {
    const res = await fetch("https://picsum.photos/1200")
    fs.writeFileSync(imagePath, Buffer.from(await res.arrayBuffer()))
}

app.get("/image", async (req, res) => {
    if (!fs.existsSync(imagePath)){
        await fetchImage()
    } else {
        const age = Date.now() - fs.statSync(imagePath).mtimeMs

        if (refresh) {
            await fetchImage()
            refresh = false
        } else if (age > tenMinutes) {
            refresh = true
        }
    }
    res.sendFile(path.resolve(imagePath))
})

app.get("/shutdown", (req, res) => {
    res.end()
    process.exit(0)
})

const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
}) 