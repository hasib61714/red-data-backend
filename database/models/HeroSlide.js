const { DataTypes } = require('sequelize')
const sequelize     = require('../connection')

const HeroSlide = sequelize.define('HeroSlide', {
  id: {
    type:          DataTypes.INTEGER.UNSIGNED,
    autoIncrement: true,
    primaryKey:    true,
  },
  title: {
    type:      DataTypes.STRING(255),
    allowNull: false,
  },
  subtitle: {
    type:      DataTypes.TEXT,
    allowNull: true,
  },
  badge: {
    type:      DataTypes.STRING(255),
    allowNull: true,
  },
  bg_image_url: {
    type:      DataTypes.STRING(500),
    allowNull: true,
  },
  cta_text: {
    type:         DataTypes.STRING(100),
    allowNull:    true,
    defaultValue: 'Get Started',
  },
  cta_link: {
    type:         DataTypes.STRING(255),
    allowNull:    true,
    defaultValue: '/contact',
  },
  sort_order: {
    type:         DataTypes.INTEGER,
    defaultValue: 0,
  },
  active: {
    type:         DataTypes.BOOLEAN,
    defaultValue: true,
  },
}, {
  tableName:  'hero_slides',
  timestamps: true,
})

module.exports = HeroSlide
