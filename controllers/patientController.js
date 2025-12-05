const Patient = require('../models/Patient');

exports.getPatients = async (req, res) => {
    res.json(await Patient.find());
};

exports.getPatient = async (req, res) => {
    res.json(await Patient.findById(req.params.id));
};

exports.createPatient = async (req, res) => {
    res.json(await Patient.create(req.body));
};

exports.updatePatient = async (req, res) => {
    res.json(await Patient.findByIdAndUpdate(req.params.id, req.body, { new: true }));
};

exports.deletePatient = async (req, res) => {
    res.json(await Patient.findByIdAndDelete(req.params.id));
};
