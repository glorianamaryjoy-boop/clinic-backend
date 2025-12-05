const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema({
    patientId: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient' },
    doctorId: { type: mongoose.Schema.Types.ObjectId, ref: 'Doctor' },
    startAt: Date,
    endAt: Date,
    notes: String
});

module.exports = mongoose.model('Appointment', appointmentSchema);
