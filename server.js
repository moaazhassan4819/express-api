import express from 'express'

const app = express()
const port = 8000

app.get('/', (req, res) => {
    res.json({
        message: "IP Found",
        ip: req.ip
    })
})

app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
})