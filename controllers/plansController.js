const { Plan } = require('../database/models')

// GET /api/plans  (public — active, by type optional)
async function getActive(req, res) {
  try {
    const where = { active: true }
    if (req.query.type) where.type = req.query.type
    const plans = await Plan.findAll({ where, order: [['sort_order', 'ASC'], ['price', 'ASC']] })
    return res.json({ plans })
  } catch (err) {
    return res.status(500).json({ error: err.message })
  }
}

// GET /api/admin/plans — returns all (via plans route with auth in server.js)
async function getAll(_req, res) {
  try {
    const plans = await Plan.findAll({ order: [['type', 'ASC'], ['sort_order', 'ASC']] })
    return res.json({ plans })
  } catch (err) {
    return res.status(500).json({ error: err.message })
  }
}

// POST /api/plans  (admin)
async function create(req, res) {
  try {
    const { name, type, price, bandwidth, features, popular, active, sort_order } = req.body
    if (!name || price === undefined) {
      return res.status(400).json({ error: 'name and price are required' })
    }
    const plan = await Plan.create({
      name:      name.trim(),
      type:      type       || 'home',
      price:     parseFloat(price),
      bandwidth: bandwidth  || null,
      features:  typeof features === 'string' ? JSON.parse(features) : (features || []),
      popular:   popular    === true || popular === 'true',
      active:    active !== undefined ? (active === true || active === 'true') : true,
      sort_order: sort_order ? parseInt(sort_order) : 0,
    })
    return res.status(201).json({ plan })
  } catch (err) {
    return res.status(500).json({ error: err.message })
  }
}

// PUT /api/plans/:id  (admin)
async function update(req, res) {
  try {
    const plan = await Plan.findByPk(req.params.id)
    if (!plan) return res.status(404).json({ error: 'Plan not found' })

    const { name, type, price, bandwidth, features, popular, active, sort_order } = req.body
    if (name       !== undefined) plan.name       = name.trim()
    if (type       !== undefined) plan.type       = type
    if (price      !== undefined) plan.price      = parseFloat(price)
    if (bandwidth  !== undefined) plan.bandwidth  = bandwidth
    if (features   !== undefined) plan.features   = typeof features === 'string' ? JSON.parse(features) : features
    if (popular    !== undefined) plan.popular    = popular === true || popular === 'true'
    if (active     !== undefined) plan.active     = active === true || active === 'true'
    if (sort_order !== undefined) plan.sort_order = parseInt(sort_order)

    await plan.save()
    return res.json({ plan })
  } catch (err) {
    return res.status(500).json({ error: err.message })
  }
}

// DELETE /api/plans/:id  (admin)
async function remove(req, res) {
  try {
    const plan = await Plan.findByPk(req.params.id)
    if (!plan) return res.status(404).json({ error: 'Plan not found' })
    await plan.destroy()
    return res.json({ message: 'Plan deleted' })
  } catch (err) {
    return res.status(500).json({ error: err.message })
  }
}

module.exports = { getActive, getAll, create, update, remove }
