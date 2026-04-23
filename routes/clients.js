// Public client routes
const router = require('express').Router()
const ctrl   = require('../controllers/clientsController')

router.get('/', ctrl.getAll)

module.exports = router
