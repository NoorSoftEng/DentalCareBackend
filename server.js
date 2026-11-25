const express = require('express')
const cors = require('cors')
const mongoose = require('mongoose')
const authRoutes = require('./routes/authRoutes')
require('dotenv').config()

const patientRoutes = require('./routes/patientRoutes')
const appointmentRoutes = require('./routes/appointmentRoutes')

const app = express()

// Middleware
app.use(cors())
app.use(express.json())

// Routes
app.use('/api/patients', patientRoutes)

app.use('/api/appointments', appointmentRoutes)
app.use('/api/auth', authRoutes)
// Test Route
app.get('/', (req, res) => {
    res.send('DentalCare API is running!')
})

// Connect to MongoDB
const connectDB = async () => {
    try {
        await mongoose.connect(process.env.DB_CON)
        console.log('MongoDB connected successfully')
    } catch (error) {
        console.log('Database connection error:', error.message)
        process.exit(1)
    }
}

// Start Server
const startServer = async () => {
    await connectDB()

    const PORT = process.env.PORT || 5000

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`)
    })
}

startServer()
