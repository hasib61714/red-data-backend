// Admin site-settings (mounted at /api/admin/site-settings)
const router      = require('express').Router()
const auth        = require('../middleware/auth')
const internalKey = require('../middleware/internalKey')
const ctrl        = require('../controllers/siteSettingsController')

router.use(internalKey)
router.use(auth)

router.get('/',        ctrl.getAll)
router.post('/',       ctrl.create)
router.put('/',        ctrl.upsert)
router.delete('/:key', ctrl.remove)

module.exports = router
