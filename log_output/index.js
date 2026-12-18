const express = require("express")
const app = express()

app.use(express.static("dist"))
app.use(express.json())

function randomString() {
    const characters = "abcdefghijklmnopqrstuvwxyz"
    let result = ""
    const charactersLength = characters.length
    for (let i = 0; i < 10; i++) {
        result += characters.charAt(Math.floor(Math.random() * charactersLength))
    }   
    return result
}

const string = randomString()
let timestamp = new Date().toISOString()

setInterval(() => {
    timestamp = new Date().toISOString("fi-FI")
    console.log(timestamp, string)
}, 5000)


app.get("/", (req, res) => {
    res.send({
        timestamp: timestamp,
        randomString: string,
    })
})

const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
}) 