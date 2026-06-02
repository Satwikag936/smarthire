const mongoose = require('mongoose')

const applicationSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    company: {
        type: String,
        required: true
    },
    role: {
        type: String,
        required: true
    },
    jobLink: {
        type: String
    },
    salary: {
        type: String
    },
    location: {
        type: String
    },
    status: {
        type: String,
        enum: ['Applied', 'Shortlisted', 'Interview', 'Offer', 'Rejected'],
        default: 'Applied'
    },
    notes: {
        type: String
    },
    appliedDate: {
        type: Date,
        default: Date.now
    }
}, {
    timestamps: true
})

const Application = mongoose.model('Application', applicationSchema)

module.exports = Application