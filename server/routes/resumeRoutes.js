const express = require('express')
const router = express.Router()
const protect = require('../middleware/authMiddleware')
const {
    addResume,
    getResumes,
    deleteResume
} = require('../controllers/resumeController')

router.post('/', protect, addResume)
router.get('/', protect, getResumes)
router.delete('/:id', protect, deleteResume)

module.exports = router