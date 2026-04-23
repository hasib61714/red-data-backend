const path      = require('path')
const fs        = require('fs')
const { Tariff } = require('../database/models')
const { getFileUrl, USE_CLOUDINARY } = require('../utils/upload')

// GET /api/admin/tariffs
async function getAll(_req, res) {
  try {
    const tariffs = await Tariff.findAll({ order: [['created_at', 'DESC']] })
    return res.json({ tariffs })
  } catch (err) {
    return res.status(500).json({ error: err.message })
  }
}

// POST /api/admin/tariffs  (multipart — file upload)
async function create(req, res) {
  try {
    const { name, category } = req.body
    if (!name) return res.status(400).json({ error: 'name is required' })
    if (!req.file) return res.status(400).json({ error: 'file is required' })

    const file_url = getFileUrl(req, '/uploads/files/tariffs')
    const tariff = await Tariff.create({
      name:     name.trim(),
      file_url,
      category: category || 'General',
    })
    return res.status(201).json({ tariff })
  } catch (err) {
    return res.status(500).json({ error: err.message })
  }
}

// DELETE /api/admin/tariffs/:id
async function remove(req, res) {
  try {
    const tariff = await Tariff.findByPk(req.params.id)
    if (!tariff) return res.status(404).json({ error: 'Tariff not found' })

    if (!USE_CLOUDINARY && tariff.file_url && tariff.file_url.startsWith('/uploads/')) {
      const filePath = path.join(__dirname, '..', tariff.file_url)
      if (fs.existsSync(filePath)) fs.unlinkSync(filePath)
    }

    await tariff.destroy()
    return res.json({ message: 'Tariff deleted' })
  } catch (err) {
    return res.status(500).json({ error: err.message })
  }
}

module.exports = { getAll, create, remove }
