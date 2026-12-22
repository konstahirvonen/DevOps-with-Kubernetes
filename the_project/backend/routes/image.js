const express = require("express")
const fs = require("fs")
const path = require("path")

const router = express.Router()
const imagePath = path.join("./data", "image.jpg")
const tenMinutes = 10 * 60 * 1000
let refresh = false

fs.mkdirSync(path.dirname(imagePath), { recursive: true })

const imageURL = process.env.IMAGE_URL

if (!imageURL) {
    throw new Error("IMAGE_URL Variable required")
}

async function fetchImage() {
    const res = await fetch(imageURL)
    fs.writeFileSync(imagePath, Buffer.from(await res.arrayBuffer()))
}

router.get("/image", async (req, res) => {
    if (!fs.existsSync(imagePath)) {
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

module.exports = router
