const express = require('express')

const app = express()

const hostname = 'localhost'
const port = 5000


app.get('/', (req, res) => {
  res.send('<h1>Hello world</h1>')
})

app.listen(port, hostname, () => { 
    console.log(`Server running at http://${hostname}:${port}/`)
})