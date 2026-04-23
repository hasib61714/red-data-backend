const { DataTypes } = require('sequelize')
const sequelize     = require('../connection')

const HowItWorks = sequelize.define('HowItWorks', {
  id: {
    type:          DataTypes.INTEGER.UNSIGNED,
    autoIncrement: true,
    primaryKey:    true,
  },
  title: {
    type:      DataTypes.STRING(255),
    allowNull: false,
  },
  description: {
    type:      DataTypes.TEXT,
    allowNull: true,
  },
  icon: {
    type:      DataTypes.STRING(100),
    allowNull: true,
  },
  sort_order: {
    type:         DataTypes.INTEGER,
    defaultValue: 0,
  },
}, {
  tableName:  'how_it_works',
  timestamps: true,
})

module.exports = HowItWorks
