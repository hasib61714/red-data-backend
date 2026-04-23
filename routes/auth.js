const router = require('express').Router()
const auth   = require('../middleware/auth')
const ctrl   = require('../controllers/authController')

router.post('/login',   ctrl.login)
router.post('/logout',  auth, ctrl.logout)
router.post('/refresh', ctrl.refresh)

module.exports = router
