// Admin blog routes (mounted at /api/admin/blogs)
const router      = require('express').Router()
const auth        = require('../middleware/auth')
const internalKey = require('../middleware/internalKey')
const { uploadImage } = require('../utils/upload')
const ctrl        = require('../controllers/blogsController')

const upload = uploadImage('blogs', 'image', 5)

router.use(internalKey)
router.use(auth)

router.get('/',     ctrl.getAll)
router.post('/',    upload, ctrl.create)
router.put('/:id',  upload, ctrl.update)
router.delete('/:id', ctrl.remove)

module.exports = router
