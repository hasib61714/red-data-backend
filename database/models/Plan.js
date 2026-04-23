const { DataTypes } = require('sequelize')
const sequelize     = require('../connection')

const Plan = sequelize.define('Plan', {
  id: {
    type:          DataTypes.INTEGER.UNSIGNED,
    autoIncrement: true,
    primaryKey:    true,
  },
  name: {
    type:      DataTypes.STRING(255),
    allowNull: false,
  },
  type: {
    type:         DataTypes.STRING(100),
    allowNull:    false,
    defaultValue: 'home',
    comment:      'home | corporate | data | ip_telephony | sms | domain',
  },
  price: {
    type:      DataTypes.DECIMAL(10, 2),
    allowNull: false,
  },
  bandwidth: {
    type:      DataTypes.STRING(100),
    allowNull: true,
  },
  features: {
    type:         DataTypes.JSON,
    allowNull:    true,
    defaultValue: [],
  },
  popular: {
    type:         DataTypes.BOOLEAN,
    defaultValue: false,
  },
  active: {
    type:         DataTypes.BOOLEAN,
    defaultValue: true,
  },
  sort_order: {
    type:         DataTypes.INTEGER,
    defaultValue: 0,
  },
}, {
  tableName:  'plans',
  timestamps: true,
})

module.exports = Plan
