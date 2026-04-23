// Admin testimonials (mounted at /api/admin/testimonials)
const router      = require('express').Router()
const auth        = require('../middleware/auth')
const internalKey = require('../middleware/internalKey')
const ctrl        = require('../controllers/testimonialsController')

router.use(internalKey)
router.use(auth)

router.get('/',     ctrl.getAll)
router.post('/',    ctrl.create)
router.put('/:id',  ctrl.update)
router.delete('/:id', ctrl.remove)

module.exports = router
