const express = require('express')
const cors = require('cors')
const connectDB = require('./config/db')
require('dotenv').config()

const authRoutes = require('./routes/authRoutes')
const applicationRoutes = require('./routes/applicationRoutes')
const reminderRoutes = require('./routes/reminderRoutes')
const resumeRoutes = require('./routes/resumeRoutes')

const app = express()

connectDB()

app.use(cors())
app.use(express.json())

app.use('/api/auth', authRoutes)
app.use('/api/applications', applicationRoutes)
app.use('/api/reminders', reminderRoutes)
app.use('/api/resumes', resumeRoutes)

app.get('/', (req, res) => {
    res.send('SmartHire Server is Running!')
})

const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
    console.log(`Server started on port ${PORT}`)
})