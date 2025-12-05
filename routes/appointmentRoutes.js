const express = require('express');
const router = express.Router();
const controller = require('../controllers/appointmentController');

router.get('/', controller.getAppointments);
router.post('/', controller.createAppointment);

router.get('/:id', controller.getAppointment);
router.put('/:id', controller.updateAppointment);
router.delete('/:id', controller.deleteAppointment);

router.get('/doctor/:doctorId', controller.getAppointmentsByDoctor);
router.get('/patient/:patientId', controller.getAppointmentsByPatient);

module.exports = router;
