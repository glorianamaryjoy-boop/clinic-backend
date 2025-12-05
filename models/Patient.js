const mongoose = require('mongoose');

const patientSchema = new mongoose.Schema({
    name: String,
    birthDate: Date,
    email: String,
    phone: String
});

module.exports = mongoose.model('Patient', patientSchema);
