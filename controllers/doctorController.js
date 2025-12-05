const Doctor = require('../models/Doctor');

exports.getDoctors = async (req, res) => {
    res.json(await Doctor.find());
};

exports.getDoctor = async (req, res) => {
    res.json(await Doctor.findById(req.params.id));
};

exports.createDoctor = async (req, res) => {
    res.json(await Doctor.create(req.body));
};

exports.updateDoctor = async (req, res) => {
    res.json(await Doctor.findByIdAndUpdate(req.params.id, req.body, { new: true }));
};

exports.deleteDoctor = async (req, res) => {
    res.json(await Doctor.findByIdAndDelete(req.params.id));
};
