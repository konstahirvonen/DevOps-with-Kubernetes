const express = require("express")

const router = express.Router()

router.get("/shutdown", (req, res) => {
    res.end()
    process.exit(0)
})

module.exports = router
