// Public site-settings
const router = require('express').Router()
const ctrl   = require('../controllers/siteSettingsController')

router.get('/', ctrl.getPublic)

module.exports = router
