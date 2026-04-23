// Public testimonials
const router = require('express').Router()
const ctrl   = require('../controllers/testimonialsController')

router.get('/', ctrl.getActive)

module.exports = router
