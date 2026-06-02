const mongoose = require('mongoose')

const reminderSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    application: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Application'
    },
    message: {
        type: String,
        required: true
    },
    remindOn: {
        type: Date,
        required: true
    },
    isCompleted: {
        type: Boolean,
        default: false
    }
}, {
    timestamps: true
})

const Reminder = mongoose.model('Reminder', reminderSchema)

module.exports = Reminder