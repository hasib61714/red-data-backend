const { DataTypes } = require('sequelize')
const sequelize     = require('../connection')

const ActivityLog = sequelize.define('ActivityLog', {
  id: {
    type:          DataTypes.INTEGER.UNSIGNED,
    autoIncrement: true,
    primaryKey:    true,
  },
  user_id: {
    type:      DataTypes.INTEGER.UNSIGNED,
    allowNull: true,
  },
  user_name: {
    type:      DataTypes.STRING(255),
    allowNull: true,
  },
  user_email: {
    type:      DataTypes.STRING(255),
    allowNull: true,
  },
  event: {
    type:      DataTypes.ENUM('login', 'logout'),
    allowNull: false,
  },
  ip: {
    type:      DataTypes.STRING(45),
    allowNull: true,
  },
  user_agent: {
    type:      DataTypes.TEXT,
    allowNull: true,
  },
}, {
  tableName:  'activity_logs',
  timestamps: true,
  updatedAt:  false,
})

module.exports = ActivityLog
