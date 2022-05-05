const express = require('express');
const router = express.Router();
const customerController = require('../controllers/customers.controller');
const helpers = require('../controllers/helpers');

router.get('/get', customerController.getAll);
router.post('/get', customerController.get);
router.post('/create', customerController.create);
router.put('/update', customerController.update);
router.put('/remove', customerController.remove);

module.exports = router;