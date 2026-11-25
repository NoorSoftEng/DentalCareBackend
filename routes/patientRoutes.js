const express = require('express')
const router = express.Router()
const protect = require('../middleware/authMiddleware')

router.use(protect)

const {
    getPatients,
    createPatient,
    updatePatient,
    deletePatient
} = require('../controllers/patientController')

// GET all patients
router.get('/', getPatients)

// POST new patient
router.post('/', createPatient)

// PUT update patient
router.put('/:id', updatePatient)

router.delete('/:id', deletePatient)

module.exports = router
