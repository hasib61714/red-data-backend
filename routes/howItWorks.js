// How It Works routes — public GET + admin CUD
const router      = require('express').Router()
const auth        = require('../middleware/auth')
const internalKey = require('../middleware/internalKey')
const ctrl        = require('../controllers/howItWorksController')

router.get('/', ctrl.getAll)
router.post('/',    internalKey, auth, ctrl.create)
router.put('/:id',  internalKey, auth, ctrl.update)
router.delete('/:id', internalKey, auth, ctrl.remove)

module.exports = router
