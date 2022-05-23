const express = require('express');
const router = express.Router();
const ordersController = require('../controllers/orders.controller');

router.get('/count', ordersController.count);
router.get('/get', ordersController.getAll);
router.post('/post', ordersController.get);
router.get('/getDetails/:id', ordersController.getDetails);

module.exports = router;