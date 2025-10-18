const express = require('express')
const router = express.Router()

// Placeholder routes for weather data
router.get('/current', (req, res) => {
  res.json({ message: 'Current weather endpoint - coming soon!' })
})

router.get('/forecast', (req, res) => {
  res.json({ message: 'Weather forecast endpoint - coming soon!' })
})

router.get('/visibility', (req, res) => {
  res.json({ message: 'Visibility prediction endpoint - coming soon!' })
})

module.exports = router


