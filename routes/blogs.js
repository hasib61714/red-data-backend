// Public blog routes
const router = require('express').Router()
const ctrl   = require('../controllers/blogsController')

router.get('/',    ctrl.getPublished)
router.get('/:id', ctrl.getOne)

module.exports = router
