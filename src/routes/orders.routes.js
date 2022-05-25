const express = require('express');
const router = express.Router();
const ordersController = require('../controllers/orders.controller');

router.get('/count', ordersController.count);
router.get('/get', ordersController.getAll);
router.post('/get', ordersController.get);
router.get('/getDetails/:id', ordersController.getDetails);
router.post('/create', ordersController.create);
router.put('/update', ordersController.update);
router.put('/remove', ordersController.remove);

module.exports = router;