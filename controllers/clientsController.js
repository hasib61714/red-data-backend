const path     = require('path')
const fs       = require('fs')
const { Client } = require('../database/models')
const { getFileUrl, USE_CLOUDINARY } = require('../utils/upload')

// GET /api/clients  (public)
async function getAll(_req, res) {
  try {
    const clients = await Client.findAll({ order: [['sort_order', 'ASC'], ['created_at', 'ASC']] })
    return res.json({ clients })
  } catch (err) {
    return res.status(500).json({ error: err.message })
  }
}

// POST /api/admin/clients  (multipart)
async function create(req, res) {
  try {
    const { name, website, sort_order } = req.body
    if (!name) return res.status(400).json({ error: 'name is required' })
    if (!req.file) return res.status(400).json({ error: 'logo image is required' })

    const logo_url = getFileUrl(req, '/uploads/images/clients')
    const client = await Client.create({
      name: name.trim(),
      logo_url,
      website:    website    || null,
      sort_order: sort_order ? parseInt(sort_order) : 0,
    })
    return res.status(201).json({ client })
  } catch (err) {
    return res.status(500).json({ error: err.message })
  }
}

// DELETE /api/admin/clients/:id
async function remove(req, res) {
  try {
    const client = await Client.findByPk(req.params.id)
    if (!client) return res.status(404).json({ error: 'Client not found' })

    if (!USE_CLOUDINARY && client.logo_url && client.logo_url.startsWith('/uploads/')) {
      const imgPath = path.join(__dirname, '..', client.logo_url)
      if (fs.existsSync(imgPath)) fs.unlinkSync(imgPath)
    }

    await client.destroy()
    return res.json({ message: 'Client deleted' })
  } catch (err) {
    return res.status(500).json({ error: err.message })
  }
}

module.exports = { getAll, create, remove }
