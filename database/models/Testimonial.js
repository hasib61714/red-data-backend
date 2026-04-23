const { DataTypes } = require('sequelize')
const sequelize     = require('../connection')

const Testimonial = sequelize.define('Testimonial', {
  id: {
    type:          DataTypes.INTEGER.UNSIGNED,
    autoIncrement: true,
    primaryKey:    true,
  },
  name: {
    type:      DataTypes.STRING(255),
    allowNull: false,
  },
  company: {
    type:      DataTypes.STRING(255),
    allowNull: true,
  },
  position: {
    type:      DataTypes.STRING(255),
    allowNull: true,
  },
  review: {
    type:      DataTypes.TEXT,
    allowNull: false,
  },
  avatar_url: {
    type:      DataTypes.STRING(500),
    allowNull: true,
  },
  rating: {
    type:         DataTypes.TINYINT.UNSIGNED,
    defaultValue: 5,
    validate:     { min: 1, max: 5 },
  },
  active: {
    type:         DataTypes.BOOLEAN,
    defaultValue: true,
  },
}, {
  tableName:  'testimonials',
  timestamps: true,
})

module.exports = Testimonial
