const bcrypt       = require('bcryptjs')
const { User, ActivityLog } = require('../database/models')
const { signAccessToken, signRefreshToken, verifyRefreshToken } = require('../utils/jwt')

// POST /api/auth/login
async function login(req, res) {
  try {
    const { email, password } = req.body
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' })
    }

    const user = await User.findOne({ where: { email: email.trim().toLowerCase() } })
    if (!user) {
      return res.status(401).json({ error: 'Invalid email or password' })
    }

    const match = await bcrypt.compare(password, user.password_hash)
    if (!match) {
      return res.status(401).json({ error: 'Invalid email or password' })
    }

    const payload      = { id: user.id, name: user.name, email: user.email, role: user.role }
    const accessToken  = signAccessToken(payload)
    const refreshToken = signRefreshToken({ id: user.id })

    // Log activity
    await ActivityLog.create({
      user_id:    user.id,
      user_name:  user.name,
      user_email: user.email,
      event:      'login',
      ip:         req.ip || req.headers['x-forwarded-for'] || '',
      user_agent: req.headers['user-agent'] || '',
    })

    return res.json({ accessToken, refreshToken, user: payload })
  } catch (err) {
    console.error(err)
    return res.status(500).json({ error: 'Internal server error' })
  }
}

// POST /api/auth/logout
async function logout(req, res) {
  try {
    const user = req.user
    if (user) {
      await ActivityLog.create({
        user_id:    user.id,
        user_name:  user.name,
        user_email: user.email,
        event:      'logout',
        ip:         req.ip || req.headers['x-forwarded-for'] || '',
        user_agent: req.headers['user-agent'] || '',
      })
    }
    return res.json({ message: 'Logged out' })
  } catch (err) {
    console.error(err)
    return res.status(500).json({ error: 'Internal server error' })
  }
}

// POST /api/auth/refresh
async function refresh(req, res) {
  try {
    const { refreshToken } = req.body
    if (!refreshToken) return res.status(400).json({ error: 'Refresh token required' })

    const decoded = verifyRefreshToken(refreshToken)
    const user    = await User.findByPk(decoded.id)
    if (!user) return res.status(401).json({ error: 'User not found' })

    const payload     = { id: user.id, name: user.name, email: user.email, role: user.role }
    const accessToken = signAccessToken(payload)
    return res.json({ accessToken })
  } catch (err) {
    return res.status(401).json({ error: 'Invalid or expired refresh token' })
  }
}

module.exports = { login, logout, refresh }
