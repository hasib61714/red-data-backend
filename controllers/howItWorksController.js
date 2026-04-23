const { HowItWorks } = require('../database/models')

async function getAll(_req, res) {
  try {
    const items = await HowItWorks.findAll({ order: [['sort_order', 'ASC']] })
    return res.json({ items })
  } catch (err) {
    return res.status(500).json({ error: err.message })
  }
}

async function create(req, res) {
  try {
    const { title, description, icon, sort_order } = req.body
    if (!title) return res.status(400).json({ error: 'title is required' })
    const item = await HowItWorks.create({
      title:      title.trim(),
      description: description || null,
      icon:       icon        || null,
      sort_order: sort_order  ? parseInt(sort_order) : 0,
    })
    return res.status(201).json({ item })
  } catch (err) {
    return res.status(500).json({ error: err.message })
  }
}

async function update(req, res) {
  try {
    const item = await HowItWorks.findByPk(req.params.id)
    if (!item) return res.status(404).json({ error: 'Item not found' })
    const { title, description, icon, sort_order } = req.body
    if (title       !== undefined) item.title       = title.trim()
    if (description !== undefined) item.description = description
    if (icon        !== undefined) item.icon        = icon
    if (sort_order  !== undefined) item.sort_order  = parseInt(sort_order)
    await item.save()
    return res.json({ item })
  } catch (err) {
    return res.status(500).json({ error: err.message })
  }
}

async function remove(req, res) {
  try {
    const item = await HowItWorks.findByPk(req.params.id)
    if (!item) return res.status(404).json({ error: 'Item not found' })
    await item.destroy()
    return res.json({ message: 'Deleted' })
  } catch (err) {
    return res.status(500).json({ error: err.message })
  }
}

module.exports = { getAll, create, update, remove }
