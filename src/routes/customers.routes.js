const express = require('express');
const router = express.Router();
const customerController = require('../controllers/customers.controller');
const helpers = require('../controllers/helpers');

router.get('/count', customerController.count);
router.get('/get', customerController.getAll);
router.get('/details/:id', customerController.getDetail);
router.post('/get', customerController.get);
router.post('/create', customerController.create);
router.put('/update', customerController.update);
router.put('/changeStatus', customerController.changeStatus);
router.put('/remove', customerController.remove);

module.exports = router;