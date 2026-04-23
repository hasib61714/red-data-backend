// Central model registry + associations
const sequelize   = require('../connection')
const User        = require('./User')
const ActivityLog = require('./ActivityLog')
const Blog        = require('./Blog')
const Client      = require('./Client')
const HeroSlide   = require('./HeroSlide')
const Plan        = require('./Plan')
const Testimonial = require('./Testimonial')
const SiteSetting = require('./SiteSetting')
const HowItWorks  = require('./HowItWorks')
const WhyUs       = require('./WhyUs')
const Tariff      = require('./Tariff')

// ── Associations ─────────────────────────────────────────────────────────────
User.hasMany(ActivityLog, { foreignKey: 'user_id', onDelete: 'SET NULL' })
ActivityLog.belongsTo(User, { foreignKey: 'user_id' })

module.exports = {
  sequelize,
  User,
  ActivityLog,
  Blog,
  Client,
  HeroSlide,
  Plan,
  Testimonial,
  SiteSetting,
  HowItWorks,
  WhyUs,
  Tariff,
}
