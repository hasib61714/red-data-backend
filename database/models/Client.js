const { DataTypes } = require('sequelize')
const sequelize     = require('../connection')

const Client = sequelize.define('Client', {
  id: {
    type:          DataTypes.INTEGER.UNSIGNED,
    autoIncrement: true,
    primaryKey:    true,
  },
  name: {
    type:      DataTypes.STRING(255),
    allowNull: false,
  },
  logo_url: {
    type:      DataTypes.STRING(500),
    allowNull: false,
  },
  website: {
    type:      DataTypes.STRING(255),
    allowNull: true,
  },
  sort_order: {
    type:         DataTypes.INTEGER,
    defaultValue: 0,
  },
}, {
  tableName:  'clients',
  timestamps: true,
  updatedAt:  false,
})

module.exports = Client
