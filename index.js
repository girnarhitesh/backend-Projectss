require('dotenv').config()
const express = require('express')
const app = express()

const port = 3000

app.get('/', (req, res) => {
    res.send('Hello World!')
})

app.get('/facebook', (req, res) => {
    res.send('this is a facebook member')
})

app.get('/twitter', (req, res) => {
    res.send('this is a  twitter clone project')
})

app.listen(process.env.PORT, () => {
    console.log(`Example app listening on port ${port}`)
})
