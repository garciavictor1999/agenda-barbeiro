const db = require('../db/init')




const stylistController = {
  getStylist: (req, res) => {
    db.all('SELECT * FROM stylist', (err, rows) => {
      if (err) {
        res.status(500).json({ error: err.message })
      }
      res.json(rows)
    })
    
  },
  createStylist: (req, res) => {
    console.log(req)
    const { name, email, phone } = req.body
    db.run('INSERT INTO stylist (name, email, phone) VALUES (?, ?, ?)', [name, email, phone], function(err) {
      if (err) {
        res.status(500).json({ error: err.message })
      }
      res.json({ id: this.lastID })
    })
  }, 
  deleteStylist: (req, res) => {
    console.log(req.params)
    const { id } = req.params
    db.run('DELETE FROM stylist WHERE id = ?', [id], function(err) {
      if (err) {
        res.status(500).json({ error: err.message })
      }
      res.json({ message: 'Stylist deleted' })
    })
  }
}

module.exports = stylistController
