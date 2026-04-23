const { DataTypes } = require('sequelize')
const sequelize     = require('../connection')

const User = sequelize.define('User', {
  id: {
    type:          DataTypes.INTEGER.UNSIGNED,
    autoIncrement: true,
    primaryKey:    true,
  },
  name: {
    type:      DataTypes.STRING(255),
    allowNull: false,
  },
  email: {
    type:      DataTypes.STRING(255),
    allowNull: false,
    unique:    true,
    validate:  { isEmail: true },
  },
  password_hash: {
    type:      DataTypes.STRING(255),
    allowNull: false,
  },
  role: {
    type:         DataTypes.ENUM('admin', 'editor'),
    defaultValue: 'admin',
    allowNull:    false,
  },
}, {
  tableName:  'users',
  timestamps: true,
})

module.exports = User
