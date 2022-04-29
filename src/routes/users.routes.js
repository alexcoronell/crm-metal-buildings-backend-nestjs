const express = require('express');
const router = express.Router();
const userController = require('../controllers/users.controller');
const helpers = require('../controllers/helpers');

router.get('/get', userController.getAll);
router.get('/getBasic', userController.getBasicData);
router.post('/getCreatedBy', userController.getCreatedBy);
router.post('/getOwner', userController.getOwner);
router.get('/getActives', userController.getActives);
router.post('/get', userController.get);
router.post('/create', userController.create);
router.put('/update', userController.update);
router.put('/updatePassword', userController.updatePassword);
router.put('/deactivate', userController.deactivate);
router.put('/activate', userController.activate);
router.put('/remove', userController.remove);
router.post('/login', userController.login);

// With verifyToken
// router.get('/get', helpers.verifyToken, userController.getAll);
// router.get('/getActives', helpers.verifyToken, userController.getActives);
// router.post('/get', helpers.verifyToken, userController.get);
// router.post('/create', helpers.verifyToken, userController.create);
// router.put('/update', helpers.verifyToken, userController.update);
// router.put('/updatePassword', helpers.verifyToken, userController.updatePassword);
// router.put('/deactivate', helpers.verifyToken, userController.deactivate);
// router.put('/activate', helpers.verifyToken, userController.activate);
// router.put('/remove', helpers.verifyToken, userController.remove);
// router.post('/login', userController.login);

module.exports = router;