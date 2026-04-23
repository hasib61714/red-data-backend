// Creates the initial admin user + syncs all DB tables
// Run: node database/seed.js
require('dotenv').config()
const bcrypt   = require('bcryptjs')
const { sequelize, User } = require('./models')

async function seed() {
  try {
    await sequelize.authenticate()
    console.log('DB connected')

    // Sync tables
    await sequelize.sync({ alter: true })
    console.log('Tables synced')

    // Create default admin if not exists
    const existing = await User.findOne({ where: { email: 'admin@reddata.com.bd' } })
    if (!existing) {
      const hash = await bcrypt.hash('Admin@1234', 12)
      await User.create({
        name:          'Super Admin',
        email:         'admin@reddata.com.bd',
        password_hash: hash,
        role:          'admin',
      })
      console.log('Default admin created:')
      console.log('  Email:    admin@reddata.com.bd')
      console.log('  Password: Admin@1234')
      console.log('  ⚠️  Change password after first login!')
    } else {
      console.log('Admin user already exists')
    }

    process.exit(0)
  } catch (err) {
    console.error('Seed failed:', err)
    process.exit(1)
  }
}

seed()
