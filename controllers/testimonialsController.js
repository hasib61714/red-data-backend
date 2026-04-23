const { Testimonial } = require('../database/models')

// GET /api/testimonials  (public — active only)
async function getActive(_req, res) {
  try {
    const items = await Testimonial.findAll({
      where: { active: true },
      order: [['created_at', 'DESC']],
    })
    return res.json({ items })
  } catch (err) {
    return res.status(500).json({ error: err.message })
  }
}

// GET /api/admin/testimonials  (admin — all)
async function getAll(_req, res) {
  try {
    const items = await Testimonial.findAll({ order: [['created_at', 'DESC']] })
    return res.json({ items })
  } catch (err) {
    return res.status(500).json({ error: err.message })
  }
}

// POST /api/admin/testimonials
async function create(req, res) {
  try {
    const { name, company, position, review, avatar_url, rating, active } = req.body
    if (!name || !review) return res.status(400).json({ error: 'name and review are required' })

    const item = await Testimonial.create({
      name:       name.trim(),
      company:    company    || null,
      position:   position   || null,
      review:     review.trim(),
      avatar_url: avatar_url || null,
      rating:     rating     ? parseInt(rating) : 5,
      active:     active !== undefined ? (active === true || active === 'true') : true,
    })
    return res.status(201).json({ item })
  } catch (err) {
    return res.status(500).json({ error: err.message })
  }
}

// PUT /api/admin/testimonials/:id
async function update(req, res) {
  try {
    const item = await Testimonial.findByPk(req.params.id)
    if (!item) return res.status(404).json({ error: 'Testimonial not found' })

    const { name, company, position, review, avatar_url, rating, active } = req.body
    if (name       !== undefined) item.name       = name.trim()
    if (company    !== undefined) item.company    = company
    if (position   !== undefined) item.position   = position
    if (review     !== undefined) item.review     = review.trim()
    if (avatar_url !== undefined) item.avatar_url = avatar_url
    if (rating     !== undefined) item.rating     = parseInt(rating)
    if (active     !== undefined) item.active     = active === true || active === 'true'

    await item.save()
    return res.json({ item })
  } catch (err) {
    return res.status(500).json({ error: err.message })
  }
}

// DELETE /api/admin/testimonials/:id
async function remove(req, res) {
  try {
    const item = await Testimonial.findByPk(req.params.id)
    if (!item) return res.status(404).json({ error: 'Testimonial not found' })
    await item.destroy()
    return res.json({ message: 'Testimonial deleted' })
  } catch (err) {
    return res.status(500).json({ error: err.message })
  }
}

module.exports = { getActive, getAll, create, update, remove }
