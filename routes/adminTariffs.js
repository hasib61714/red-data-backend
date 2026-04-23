// Admin tariffs (mounted at /api/admin/tariffs)
const router      = require('express').Router()
const auth        = require('../middleware/auth')
const internalKey = require('../middleware/internalKey')
const path        = require('path')
const fs          = require('fs')
const { uploadFile } = require('../utils/upload')
const ctrl        = require('../controllers/tariffsController')

// Ensure upload dir exists
const tariffDir = path.join(__dirname, '..', 'uploads', 'files', 'tariffs')
if (!fs.existsSync(tariffDir)) fs.mkdirSync(tariffDir, { recursive: true })

const upload = uploadFile('tariffs', 'file', 20)

router.use(internalKey)
router.use(auth)

router.get('/',     ctrl.getAll)
router.post('/',    upload, ctrl.create)
router.delete('/:id', ctrl.remove)

module.exports = router
