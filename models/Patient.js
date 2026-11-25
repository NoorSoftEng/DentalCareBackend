const mongoose = require('mongoose')

const patientSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true,
        trim: true
    },

    email: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },

    phone: {
        type: String,
        required: true
    },

    age: {
        type: Number,
        required: true,
        min: 1,
        max: 120
    },

    gender: {
        type: String,
        required: true,
        enum: ['Male', 'Female']
    },

    medicalNotes: {
        type: String,
        default: ''
    }

}, {
    timestamps: true
})

const Patient = mongoose.model('Patient', patientSchema)

module.exports = Patient
