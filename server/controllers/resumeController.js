const Resume = require('../models/Resume')

// ADD RESUME
const addResume = async (req, res) => {
    try {
        const { label, fileUrl, fileName } = req.body

        const resume = await Resume.create({
            user: req.user._id,
            label,
            fileUrl,
            fileName
        })

        res.status(201).json(resume)

    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

// GET ALL RESUMES
const getResumes = async (req, res) => {
    try {
        const resumes = await Resume.find({ user: req.user._id })
        res.status(200).json(resumes)

    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

// DELETE RESUME
const deleteResume = async (req, res) => {
    try {
        const resume = await Resume.findById(req.params.id)

        if (!resume) {
            return res.status(404).json({ message: 'Resume not found' })
        }

        if (resume.user.toString() !== req.user._id.toString()) {
            return res.status(401).json({ message: 'Not authorized' })
        }

        await Resume.findByIdAndDelete(req.params.id)

        res.status(200).json({ message: 'Resume deleted' })

    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

module.exports = { addResume, getResumes, deleteResume }