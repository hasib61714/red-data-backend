const router      = require('express').Router()
const auth        = require('../middleware/auth')
const internalKey = require('../middleware/internalKey')
const ctrl        = require('../controllers/usersController')

router.use(internalKey)
router.use(auth)

router.get('/',     ctrl.getUsers)
router.post('/',    ctrl.createUser)
router.put('/:id',  ctrl.updateUser)
router.delete('/:id', ctrl.deleteUser)

module.exports = router
