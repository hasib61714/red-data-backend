const { DataTypes } = require('sequelize')
const sequelize     = require('../connection')

const SiteSetting = sequelize.define('SiteSetting', {
  id: {
    type:          DataTypes.INTEGER.UNSIGNED,
    autoIncrement: true,
    primaryKey:    true,
  },
  grp: {
    type:         DataTypes.STRING(100),
    allowNull:    false,
    defaultValue: 'general',
    comment:      'Group: general | video_section | page_home | page_about | social | seo | ...',
  },
  key: {
    type:      DataTypes.STRING(255),
    allowNull: false,
    unique:    true,
  },
  value: {
    type:      DataTypes.TEXT('long'),
    allowNull: true,
  },
}, {
  tableName:  'site_settings',
  timestamps: true,
  createdAt:  false,
})

module.exports = SiteSetting
