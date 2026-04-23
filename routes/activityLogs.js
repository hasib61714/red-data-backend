// Activity logs (admin only)
const router      = require('express').Router()
const auth        = require('../middleware/auth')
const internalKey = require('../middleware/internalKey')
const ctrl        = require('../controllers/activityLogsController')

router.use(internalKey)
router.use(auth)

router.get('/', ctrl.getAll)

module.exports = router
