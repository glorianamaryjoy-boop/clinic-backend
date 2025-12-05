const Appointment = require('../models/Appointment');

exports.getAppointments = async (req, res) => {
    res.json(await Appointment.find().populate('patientId doctorId'));
};

exports.getAppointment = async (req, res) => {
    res.json(await Appointment.findById(req.params.id));
};

exports.createAppointment = async (req, res) => {
    res.json(await Appointment.create(req.body));
};

exports.updateAppointment = async (req, res) => {
    res.json(await Appointment.findByIdAndUpdate(req.params.id, req.body, { new: true }));
};

exports.deleteAppointment = async (req, res) => {
    res.json(await Appointment.findByIdAndDelete(req.params.id));
};

exports.getAppointmentsByDoctor = async (req, res) => {
    res.json(await Appointment.find({ doctorId: req.params.doctorId }));
};

exports.getAppointmentsByPatient = async (req, res) => {
    res.json(await Appointment.find({ patientId: req.params.patientId }));
};
