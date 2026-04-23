// Admin client routes (mounted at /api/admin/clients)
const router      = require('express').Router()
const auth        = require('../middleware/auth')
const internalKey = require('../middleware/internalKey')
const { uploadImage } = require('../utils/upload')
const ctrl        = require('../controllers/clientsController')

const upload = uploadImage('clients', 'logo', 2)

router.use(internalKey)
router.use(auth)

router.post('/',    upload, ctrl.create)
router.delete('/:id', ctrl.remove)

module.exports = router
