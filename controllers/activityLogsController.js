const { ActivityLog } = require('../database/models')

// GET /api/activity-logs?limit=50
async function getAll(req, res) {
  try {
    const limit = Math.min(parseInt(req.query.limit || '50'), 500)
    const logs  = await ActivityLog.findAll({
      order: [['created_at', 'DESC']],
      limit,
    })
    return res.json({ logs })
  } catch (err) {
    return res.status(500).json({ error: err.message })
  }
}

module.exports = { getAll }
