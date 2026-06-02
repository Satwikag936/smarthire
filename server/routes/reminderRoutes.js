const express = require('express')
const router = express.Router()
const protect = require('../middleware/authMiddleware')
const {
    addReminder,
    getReminders,
    completeReminder,
    deleteReminder
} = require('../controllers/reminderController')

router.post('/', protect, addReminder)
router.get('/', protect, getReminders)
router.put('/:id', protect, completeReminder)
router.delete('/:id', protect, deleteReminder)

module.exports = router