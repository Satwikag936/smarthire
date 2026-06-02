const Application = require('../models/Application')

// ADD APPLICATION
const addApplication = async (req, res) => {
    try {
        const { company, role, jobLink, salary, location, notes } = req.body

        const application = await Application.create({
            user: req.user._id,
            company,
            role,
            jobLink,
            salary,
            location,
            notes
        })

        res.status(201).json(application)

    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

// GET ALL APPLICATIONS
const getApplications = async (req, res) => {
    try {
        const applications = await Application.find({ user: req.user._id })
        res.status(200).json(applications)

    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

// UPDATE APPLICATION
const updateApplication = async (req, res) => {
    try {
        const application = await Application.findById(req.params.id)

        if (!application) {
            return res.status(404).json({ message: 'Application not found' })
        }

        if (application.user.toString() !== req.user._id.toString()) {
            return res.status(401).json({ message: 'Not authorized' })
        }

        const updated = await Application.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        )

        res.status(200).json(updated)

    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

// DELETE APPLICATION
const deleteApplication = async (req, res) => {
    try {
        const application = await Application.findById(req.params.id)

        if (!application) {
            return res.status(404).json({ message: 'Application not found' })
        }

        if (application.user.toString() !== req.user._id.toString()) {
            return res.status(401).json({ message: 'Not authorized' })
        }

        await Application.findByIdAndDelete(req.params.id)

        res.status(200).json({ message: 'Application deleted' })

    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

module.exports = { addApplication, getApplications, updateApplication, deleteApplication }