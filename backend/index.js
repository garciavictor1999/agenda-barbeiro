
const express = require('express')
const app = express()
const port = 3000
const stylistController = require('./src/controller/stylist')
app.use(express.json())
app.get('/', (req, res) => {
  res.send('Hello World!')
})
app.get('/stylist', 
  stylistController.getStylist)
app.post('/stylist', 
  stylistController.createStylist)
app.delete('/stylist/:id', 
  stylistController.deleteStylist)
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
  module.exports = app
