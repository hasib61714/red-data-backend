const path        = require('path')
const fs          = require('fs')
const { HeroSlide } = require('../database/models')
const { getFileUrl, USE_CLOUDINARY } = require('../utils/upload')

// GET /api/hero-slides  (public — active only)
async function getActive(_req, res) {
  try {
    const slides = await HeroSlide.findAll({
      where: { active: true },
      order: [['sort_order', 'ASC']],
    })
    return res.json({ slides })
  } catch (err) {
    return res.status(500).json({ error: err.message })
  }
}

// GET /api/admin/hero-slides  (admin — all)
async function getAll(_req, res) {
  try {
    const slides = await HeroSlide.findAll({ order: [['sort_order', 'ASC']] })
    return res.json({ slides })
  } catch (err) {
    return res.status(500).json({ error: err.message })
  }
}

// POST /api/admin/hero-slides  (multipart)
async function create(req, res) {
  try {
    const { title, subtitle, badge, cta_text, cta_link, sort_order, active } = req.body
    if (!title) return res.status(400).json({ error: 'title is required' })

    const bg_image_url = getFileUrl(req, '/uploads/images/hero')

    const slide = await HeroSlide.create({
      title:      title.trim(),
      subtitle:   subtitle   || null,
      badge:      badge      || null,
      bg_image_url,
      cta_text:   cta_text   || 'Get Started',
      cta_link:   cta_link   || '/contact',
      sort_order: sort_order ? parseInt(sort_order) : 0,
      active:     active !== undefined ? (active === 'true' || active === true) : true,
    })
    return res.status(201).json({ slide })
  } catch (err) {
    return res.status(500).json({ error: err.message })
  }
}

// PUT /api/admin/hero-slides/:id  (multipart)
async function update(req, res) {
  try {
    const slide = await HeroSlide.findByPk(req.params.id)
    if (!slide) return res.status(404).json({ error: 'Slide not found' })

    const { title, subtitle, badge, cta_text, cta_link, sort_order, active } = req.body
    if (title      !== undefined) slide.title      = title.trim()
    if (subtitle   !== undefined) slide.subtitle   = subtitle
    if (badge      !== undefined) slide.badge      = badge
    if (cta_text   !== undefined) slide.cta_text   = cta_text
    if (cta_link   !== undefined) slide.cta_link   = cta_link
    if (sort_order !== undefined) slide.sort_order = parseInt(sort_order)
    if (active     !== undefined) slide.active     = active === 'true' || active === true

    if (req.file) {
      if (!USE_CLOUDINARY && slide.bg_image_url && slide.bg_image_url.startsWith('/uploads/')) {
        const old = path.join(__dirname, '..', slide.bg_image_url)
        if (fs.existsSync(old)) fs.unlinkSync(old)
      }
      slide.bg_image_url = getFileUrl(req, '/uploads/images/hero')
    }

    await slide.save()
    return res.json({ slide })
  } catch (err) {
    return res.status(500).json({ error: err.message })
  }
}

// DELETE /api/admin/hero-slides/:id
async function remove(req, res) {
  try {
    const slide = await HeroSlide.findByPk(req.params.id)
    if (!slide) return res.status(404).json({ error: 'Slide not found' })

    if (!USE_CLOUDINARY && slide.bg_image_url && slide.bg_image_url.startsWith('/uploads/')) {
      const imgPath = path.join(__dirname, '..', slide.bg_image_url)
      if (fs.existsSync(imgPath)) fs.unlinkSync(imgPath)
    }

    await slide.destroy()
    return res.json({ message: 'Slide deleted' })
  } catch (err) {
    return res.status(500).json({ error: err.message })
  }
}

module.exports = { getActive, getAll, create, update, remove }
