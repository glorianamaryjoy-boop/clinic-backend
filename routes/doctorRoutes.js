const express = require('express');
const router = express.Router();
const controller = require('../controllers/doctorController');

router.get('/', controller.getDoctors);
router.post('/', controller.createDoctor);
router.get('/:id', controller.getDoctor);
router.put('/:id', controller.updateDoctor);
router.delete('/:id', controller.deleteDoctor);

module.exports = router;
