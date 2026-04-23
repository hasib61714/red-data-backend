const { DataTypes } = require('sequelize')
const sequelize     = require('../connection')

const Blog = sequelize.define('Blog', {
  id: {
    type:          DataTypes.INTEGER.UNSIGNED,
    autoIncrement: true,
    primaryKey:    true,
  },
  title: {
    type:      DataTypes.STRING(255),
    allowNull: false,
  },
  slug: {
    type:      DataTypes.STRING(255),
    allowNull: false,
    unique:    true,
  },
  excerpt: {
    type:      DataTypes.TEXT,
    allowNull: true,
  },
  content: {
    type:      DataTypes.TEXT('long'),
    allowNull: true,
  },
  image_url: {
    type:      DataTypes.STRING(500),
    allowNull: true,
  },
  category: {
    type:         DataTypes.STRING(100),
    allowNull:    true,
    defaultValue: 'General',
  },
  published: {
    type:         DataTypes.BOOLEAN,
    defaultValue: false,
    allowNull:    false,
  },
  author: {
    type:         DataTypes.STRING(255),
    allowNull:    true,
    defaultValue: 'Admin',
  },
}, {
  tableName:  'blogs',
  timestamps: true,
})

module.exports = Blog
