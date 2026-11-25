const express = require('express')
const router = express.Router()
const protect = require('../middleware/authMiddleware')
router.use(protect)

const {
    getAppointments,
    createAppointment,
    updateAppointment,
    deleteAppointment,
        updateAppointmentStatus

} = require('../controllers/appointmentController')

router.get('/', getAppointments)
router.post('/', createAppointment)
router.put('/:id', updateAppointment)
router.delete('/:id', deleteAppointment)
router.patch('/:id/status', updateAppointmentStatus)

module.exports = router

