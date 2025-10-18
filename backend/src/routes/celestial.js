const express = require('express')
const router = express.Router()

// Placeholder routes for celestial events
router.get('/events', (req, res) => {
  res.json({ message: 'Celestial events endpoint - coming soon!' })
})

router.get('/planets', (req, res) => {
  res.json({ message: 'Planetary positions endpoint - coming soon!' })
})

router.get('/iss-passes', (req, res) => {
  res.json({ message: 'ISS passes endpoint - coming soon!' })
})

module.exports = router


