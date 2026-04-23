// Public tariffs route — read-only
const router = require('express').Router()
const { Tariff } = require('../database/models')

router.get('/', async (_req, res) => {
  try {
    const tariffs = await Tariff.findAll({ order: [['created_at', 'DESC']] })
    return res.json({ tariffs })
  } catch (err) {
    return res.status(500).json({ error: err.message })
  }
})

module.exports = router
