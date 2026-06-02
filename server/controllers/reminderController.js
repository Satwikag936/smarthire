const Reminder = require('../models/Reminder')

// ADD REMINDER
const addReminder = async (req, res) => {
    try {
        const { message, remindOn, application } = req.body

        const reminder = await Reminder.create({
            user: req.user._id,
            message,
            remindOn,
            application
        })

        res.status(201).json(reminder)

    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

// GET ALL REMINDERS
const getReminders = async (req, res) => {
    try {
        const reminders = await Reminder.find({ user: req.user._id })
            .populate('application', 'company role')
            .sort({ remindOn: 1 })

        res.status(200).json(reminders)

    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

// MARK REMINDER AS COMPLETE
const completeReminder = async (req, res) => {
    try {
        const reminder = await Reminder.findById(req.params.id)

        if (!reminder) {
            return res.status(404).json({ message: 'Reminder not found' })
        }

        if (reminder.user.toString() !== req.user._id.toString()) {
            return res.status(401).json({ message: 'Not authorized' })
        }

        const updated = await Reminder.findByIdAndUpdate(
            req.params.id,
            { isCompleted: true },
            { new: true }
        )

        res.status(200).json(updated)

    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

// DELETE REMINDER
const deleteReminder = async (req, res) => {
    try {
        const reminder = await Reminder.findById(req.params.id)

        if (!reminder) {
            return res.status(404).json({ message: 'Reminder not found' })
        }

        if (reminder.user.toString() !== req.user._id.toString()) {
            return res.status(401).json({ message: 'Not authorized' })
        }

        await Reminder.findByIdAndDelete(req.params.id)

        res.status(200).json({ message: 'Reminder deleted' })

    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

module.exports = { addReminder, getReminders, completeReminder, deleteReminder }