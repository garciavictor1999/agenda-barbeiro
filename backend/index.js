
const express = require('express')
const app = express()
const port = 3000
const stylistController = require('./src/controller/stylist')

app.get('/', (req, res) => {
  res.send('Hello World!')
})
app.get('/stylist', 
  stylistController.getStylist)
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
  module.exports = app