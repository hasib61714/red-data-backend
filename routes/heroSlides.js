// Public hero slides (active only)
const router = require('express').Router()
const ctrl   = require('../controllers/heroSlidesController')

router.get('/', ctrl.getActive)

module.exports = router
