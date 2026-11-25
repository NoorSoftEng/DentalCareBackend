const Appointment = require('../models/Appointment')
const Patient = require('../models/Patient')

// Get all appointments
const getAppointments = async (req, res) => {
    try {
        const appointments = await Appointment.find()
            .populate('patient', 'name email phone')

        res.status(200).json(appointments)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

// Create appointment
const createAppointment = async (req, res) => {
    try {
        const patientExists = await Patient.findById(req.body.patient)

        if (!patientExists) {
            return res.status(404).json({ message: 'Patient not found' })
        }

        const appointment = await Appointment.create(req.body)

        res.status(201).json(appointment)
    } catch (error) {
        res.status(400).json({ message: error.message })
    }
}

// Update appointment
const updateAppointment = async (req, res) => {
    try {
        const appointment = await Appointment.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        ).populate('patient', 'name email phone')

        if (!appointment) {
            return res.status(404).json({
                message: 'Appointment not found'
            })
        }

        res.status(200).json(appointment)

    } catch (error) {
        res.status(400).json({
            message: error.message
        })
    }
}
// Update appointment status
const updateAppointmentStatus = async (req, res) => {
    try {
        const { status } = req.body

        const allowedStatuses = [
            'Scheduled',
            'Completed',
            'Cancelled'
        ]

        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({
                message: 'Invalid appointment status'
            })
        }

        const appointment = await Appointment.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true, runValidators: true }
        ).populate('patient', 'name email phone')

        if (!appointment) {
            return res.status(404).json({
                message: 'Appointment not found'
            })
        }

        res.status(200).json(appointment)

    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}

// Delete appointment
const deleteAppointment = async (req, res) => {
    try {
        const appointment = await Appointment.findByIdAndDelete(
            req.params.id
        )

        if (!appointment) {
            return res.status(404).json({
                message: 'Appointment not found'
            })
        }

        res.status(200).json({
            message: 'Appointment deleted successfully'
        })

    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}

module.exports = {
    getAppointments,
    createAppointment,
    updateAppointment,
    deleteAppointment,
        updateAppointmentStatus


}