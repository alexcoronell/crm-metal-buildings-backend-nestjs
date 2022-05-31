const express = require('express');
const router = express.Router();
const userController = require('../controllers/users.controller');
const requireToken = require('../middlewares/requireToken');

// With verifyToken
router.get('/get', requireToken, userController.getAll);
router.get('/getActives', requireToken, userController.getActives);
router.post('/get', requireToken, userController.get);
router.get('/getProfile/:id', userController.getProfile);
router.get('/getBasic', userController.getBasicData);
router.post('/checkSuperUser', requireToken, userController.checkSuperUser);
router.post('/getCreatedBy', userController.getCreatedBy);
router.post('/getOwner', userController.getOwner);
router.post('/create', requireToken, userController.create);
router.put('/update', requireToken, userController.update);
router.put('/updatePassword', requireToken, userController.updatePassword);
router.put('/deactivate', requireToken, userController.deactivate);
router.put('/activate', requireToken, userController.activate);
router.put('/remove', requireToken, userController.remove);
router.post('/login', userController.login);

module.exports = router;