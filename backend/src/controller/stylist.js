

const stylist = {
  id: 1,
  name: 'John Doe',
  email: 'john.doe@example.com',
  phone: '1234567890'
}
const stylistController = {
  getStylist: (req, res) => {
    res.json(stylist)
  }
}

module.exports = stylistController
