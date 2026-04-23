// Plans routes — public GET + admin CUD (protected)
const router      = require('express').Router()
const auth        = require('../middleware/auth')
const internalKey = require('../middleware/internalKey')
const ctrl        = require('../controllers/plansController')

// Public
router.get('/', ctrl.getActive)

// Admin (protected)
router.post('/',    internalKey, auth, ctrl.create)
router.put('/:id',  internalKey, auth, ctrl.update)
router.delete('/:id', internalKey, auth, ctrl.remove)

// Admin GET all (returns inactive too)
router.get('/all',  internalKey, auth, ctrl.getAll)

module.exports = router
