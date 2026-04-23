const bcrypt = require('bcryptjs')
const { User } = require('../database/models')

// GET /api/users
async function getUsers(_req, res) {
  try {
    const users = await User.findAll({
      attributes: ['id', 'name', 'email', 'role', 'created_at'],
      order: [['created_at', 'DESC']],
    })
    return res.json({ users })
  } catch (err) {
    console.error(err)
    return res.status(500).json({ error: err.message })
  }
}

// POST /api/users
async function createUser(req, res) {
  try {
    const { name, email, password, role } = req.body
    if (!name || !email || !password) {
      return res.status(400).json({ error: 'name, email, and password are required' })
    }

    const existing = await User.findOne({ where: { email: email.trim().toLowerCase() } })
    if (existing) return res.status(409).json({ error: 'Email already in use' })

    const password_hash = await bcrypt.hash(password, 12)
    const user = await User.create({
      name:    name.trim(),
      email:   email.trim().toLowerCase(),
      password_hash,
      role:    role || 'admin',
    })

    return res.status(201).json({
      user: { id: user.id, name: user.name, email: user.email, role: user.role },
    })
  } catch (err) {
    console.error(err)
    return res.status(500).json({ error: err.message })
  }
}

// PUT /api/users/:id
async function updateUser(req, res) {
  try {
    const user = await User.findByPk(req.params.id)
    if (!user) return res.status(404).json({ error: 'User not found' })

    const { name, email, password, role } = req.body
    if (name)  user.name  = name.trim()
    if (email) user.email = email.trim().toLowerCase()
    if (role)  user.role  = role
    if (password) user.password_hash = await bcrypt.hash(password, 12)

    await user.save()
    return res.json({ user: { id: user.id, name: user.name, email: user.email, role: user.role } })
  } catch (err) {
    console.error(err)
    return res.status(500).json({ error: err.message })
  }
}

// DELETE /api/users/:id
async function deleteUser(req, res) {
  try {
    const user = await User.findByPk(req.params.id)
    if (!user) return res.status(404).json({ error: 'User not found' })
    await user.destroy()
    return res.json({ message: 'User deleted' })
  } catch (err) {
    console.error(err)
    return res.status(500).json({ error: err.message })
  }
}

module.exports = { getUsers, createUser, updateUser, deleteUser }
