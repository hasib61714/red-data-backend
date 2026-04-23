// Run once to sync all models to the database
require('dotenv').config()
const { sequelize } = require('./models')

async function main() {
  try {
    await sequelize.authenticate()
    console.log('DB connected')
    // alter: true — safe update (does not drop tables)
    await sequelize.sync({ alter: true })
    console.log('All tables synced successfully')
    process.exit(0)
  } catch (err) {
    console.error('Sync failed:', err)
    process.exit(1)
  }
}

main()
