const { DataTypes } = require('sequelize')
const sequelize     = require('../connection')

const Tariff = sequelize.define('Tariff', {
  id: {
    type:          DataTypes.INTEGER.UNSIGNED,
    autoIncrement: true,
    primaryKey:    true,
  },
  name: {
    type:      DataTypes.STRING(255),
    allowNull: false,
  },
  file_url: {
    type:      DataTypes.STRING(500),
    allowNull: false,
  },
  category: {
    type:         DataTypes.STRING(100),
    allowNull:    true,
    defaultValue: 'General',
  },
}, {
  tableName:  'tariffs',
  timestamps: true,
  updatedAt:  false,
})

module.exports = Tariff
