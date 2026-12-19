const fs = require("fs")
const path = require("path")

const filePath = "/usr/src/app/files/output.txt"

fs.mkdirSync(path.dirname(filePath), { recursive: true })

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

const writeLine = () => {
    let timestamp = new Date().toISOString()
    const line = `${timestamp}: ${string}`
    fs.appendFileSync(filePath, `${line}\n`, "utf8")
    console.log(line)
}

writeLine()
setInterval(writeLine, 5000)