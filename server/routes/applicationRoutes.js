const express = require('express')
const router = express.Router()
const protect = require('../middleware/authMiddleware')
const {
    addApplication,
    getApplications,
    updateApplication,
    deleteApplication
} = require('../controllers/applicationController')

router.post('/', protect, addApplication)
router.get('/', protect, getApplications)
router.put('/:id', protect, updateApplication)
router.delete('/:id', protect, deleteApplication)

module.exports = router