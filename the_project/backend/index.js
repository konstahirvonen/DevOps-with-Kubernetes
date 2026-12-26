require("dotenv").config()
const { initDb } = require("./db")

const app = require("./app")

const PORT = process.env.PORT

async function start() {
    try {
        await initDb()
        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`)
        })
    } catch (err) {
        console.log("Database error", err)
        process.exit(1)
    }
}

start()