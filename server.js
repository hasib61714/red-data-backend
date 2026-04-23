require('dotenv').config()
const express     = require('express')
const cors        = require('cors')
const helmet      = require('helmet')
const morgan      = require('morgan')
const path        = require('path')
const rateLimit   = require('express-rate-limit')

const app = express()

// ── Security headers ──────────────────────────────────────────────────────────
app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }))

// ── CORS ──────────────────────────────────────────────────────────────────────
const allowedOrigins = [
  process.env.FRONTEND_URL || 'http://localhost:3000',
  'https://red-data-website-main.vercel.app',
]
app.use(cors({
  origin(origin, cb) {
    if (!origin || allowedOrigins.includes(origin)) return cb(null, true)
    cb(new Error(`CORS: origin ${origin} not allowed`))
  },
  credentials: true,
}))

// ── Body parsers ──────────────────────────────────────────────────────────────
app.use(express.json({ limit: '10mb' }))
app.use(express.urlencoded({ extended: true }))

// ── Logging ───────────────────────────────────────────────────────────────────
if (process.env.NODE_ENV !== 'test') app.use(morgan('dev'))

// ── Static files (uploaded images / files) ────────────────────────────────────
app.use('/uploads', express.static(path.join(__dirname, 'uploads')))

// ── Global rate limiter (100 req / 15 min per IP) ─────────────────────────────
app.use(rateLimit({ windowMs: 15 * 60 * 1000, max: 300, standardHeaders: true, legacyHeaders: false }))

// ── Routes ────────────────────────────────────────────────────────────────────
app.use('/api/auth',          require('./routes/auth'))
app.use('/api/users',         require('./routes/users'))
app.use('/api/blogs',         require('./routes/blogs'))
app.use('/api/admin/blogs',   require('./routes/adminBlogs'))
app.use('/api/clients',       require('./routes/clients'))
app.use('/api/admin/clients', require('./routes/adminClients'))
app.use('/api/hero-slides',   require('./routes/heroSlides'))
app.use('/api/admin/hero-slides', require('./routes/adminHeroSlides'))
app.use('/api/plans',         require('./routes/plans'))
app.use('/api/testimonials',  require('./routes/testimonials'))
app.use('/api/admin/testimonials', require('./routes/adminTestimonials'))
app.use('/api/admin/site-settings', require('./routes/adminSiteSettings'))
app.use('/api/site-settings', require('./routes/siteSettings'))
app.use('/api/how-it-works',  require('./routes/howItWorks'))
app.use('/api/why-us',        require('./routes/whyUs'))
app.use('/api/tariffs',       require('./routes/tariffs'))
app.use('/api/admin/tariffs', require('./routes/adminTariffs'))
app.use('/api/admin/video-section', require('./routes/adminVideoSection'))
app.use('/api/activity-logs', require('./routes/activityLogs'))

// ── Health check ──────────────────────────────────────────────────────────────
app.get('/health', (_req, res) => res.json({ status: 'ok', time: new Date().toISOString() }))

// ── 404 ───────────────────────────────────────────────────────────────────────
app.use((_req, res) => res.status(404).json({ error: 'Route not found' }))

// ── Global error handler ──────────────────────────────────────────────────────
// eslint-disable-next-line no-unused-vars
app.use((err, _req, res, _next) => {
  console.error(err)
  res.status(err.status || 500).json({ error: err.message || 'Internal server error' })
})

// ── Start ─────────────────────────────────────────────────────────────────────
const PORT = process.env.PORT || 4000
app.listen(PORT, () => console.log(`Red Data API running on http://localhost:${PORT}`))

module.exports = app
