const slugify  = require('slugify')
const path     = require('path')
const fs       = require('fs')
const { Blog } = require('../database/models')
const { getFileUrl, USE_CLOUDINARY } = require('../utils/upload')

function makeSlug(title) {
  return slugify(title, { lower: true, strict: true, trim: true })
}

// GET /api/admin/blogs  (admin — all)
async function getAll(_req, res) {
  try {
    const blogs = await Blog.findAll({ order: [['created_at', 'DESC']] })
    return res.json({ blogs })
  } catch (err) {
    return res.status(500).json({ error: err.message })
  }
}

// GET /api/blogs  (public — published only)
async function getPublished(_req, res) {
  try {
    const blogs = await Blog.findAll({
      where:      { published: true },
      attributes: ['id', 'title', 'slug', 'excerpt', 'image_url', 'category', 'author', 'created_at'],
      order:      [['created_at', 'DESC']],
    })
    return res.json({ blogs })
  } catch (err) {
    return res.status(500).json({ error: err.message })
  }
}

// GET /api/blogs/:id
async function getOne(req, res) {
  try {
    const blog = await Blog.findOne({
      where: { id: req.params.id, published: true },
    })
    if (!blog) return res.status(404).json({ error: 'Blog not found' })
    return res.json({ blog })
  } catch (err) {
    return res.status(500).json({ error: err.message })
  }
}

// POST /api/admin/blogs  (multipart/form-data)
async function create(req, res) {
  try {
    const { title, excerpt, content, category, published, author } = req.body
    if (!title) return res.status(400).json({ error: 'title is required' })

    let slug = makeSlug(title)
    const existing = await Blog.findOne({ where: { slug } })
    if (existing) slug = `${slug}-${Date.now()}`

    const image_url = getFileUrl(req, '/uploads/images/blogs')

    const blog = await Blog.create({
      title: title.trim(),
      slug,
      excerpt:   excerpt  || null,
      content:   content  || null,
      image_url,
      category:  category || 'General',
      published: published === 'true' || published === true,
      author:    author   || 'Admin',
    })
    return res.status(201).json({ blog })
  } catch (err) {
    console.error(err)
    return res.status(500).json({ error: err.message })
  }
}

// PUT /api/admin/blogs/:id  (multipart/form-data)
async function update(req, res) {
  try {
    const blog = await Blog.findByPk(req.params.id)
    if (!blog) return res.status(404).json({ error: 'Blog not found' })

    const { title, excerpt, content, category, published, author } = req.body

    if (title && title !== blog.title) {
      let slug = makeSlug(title)
      const dup = await Blog.findOne({ where: { slug } })
      if (dup && dup.id !== blog.id) slug = `${slug}-${Date.now()}`
      blog.slug  = slug
      blog.title = title.trim()
    }

    if (excerpt  !== undefined) blog.excerpt   = excerpt
    if (content  !== undefined) blog.content   = content
    if (category !== undefined) blog.category  = category
    if (author   !== undefined) blog.author    = author
    if (published !== undefined) blog.published = published === 'true' || published === true

    if (req.file) {
      if (!USE_CLOUDINARY && blog.image_url && blog.image_url.startsWith('/uploads/')) {
        const oldPath = path.join(__dirname, '..', blog.image_url)
        if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath)
      }
      blog.image_url = getFileUrl(req, '/uploads/images/blogs')
    }

    await blog.save()
    return res.json({ blog })
  } catch (err) {
    console.error(err)
    return res.status(500).json({ error: err.message })
  }
}

// DELETE /api/admin/blogs/:id
async function remove(req, res) {
  try {
    const blog = await Blog.findByPk(req.params.id)
    if (!blog) return res.status(404).json({ error: 'Blog not found' })

    if (!USE_CLOUDINARY && blog.image_url && blog.image_url.startsWith('/uploads/')) {
      const imgPath = path.join(__dirname, '..', blog.image_url)
      if (fs.existsSync(imgPath)) fs.unlinkSync(imgPath)
    }

    await blog.destroy()
    return res.json({ message: 'Blog deleted' })
  } catch (err) {
    return res.status(500).json({ error: err.message })
  }
}

module.exports = { getAll, getPublished, getOne, create, update, remove }
