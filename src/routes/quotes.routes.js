const express = require('express');
const router = express.Router();
const quoteController = require('../controllers/quotes.controller');
const helpers = require('../controllers/helpers');

router.get('/get', quoteController.getAll);
router.post('/get', quoteController.get);
router.get('/details/:id', quoteController.getDetail);
router.post('/create', quoteController.create);
router.put('/update', quoteController.update);
router.put('/remove', quoteController.remove);
router.post('/getEntryDoors', quoteController.getEntryDoors);
router.put('/updateEntryDoor', quoteController.updateEntryDoor);
router.delete('/removeEntryDoor/:id', quoteController.removeEntryDoor);
router.post('/getWindows', quoteController.getWindows);
router.put('/updateWindow', quoteController.updateWindow);
router.delete('/removeWindow/:id', quoteController.removeWindow);
router.post('/getFrameOuts', quoteController.getFrameOuts);
router.put('/updateFrameOut', quoteController.updateFrameOut);
router.delete('/removeFrameOut/:id', quoteController.removeFrameOut);
router.post('/getOverheadDoors', quoteController.getOverheadDoors);
router.put('/updateOverheadDoor', quoteController.updateOverheadDoor);
router.delete('/removeOverheadDoor/:id', quoteController.removeOverheadDoor);
router.post('/getExtraPanels', quoteController.getExtraPanels);
router.put('/updateExtraPanel', quoteController.updateExtraPanel);
router.delete('/removeExtraPanel/:id', quoteController.removeExtraPanel);

router.get('/getAllTasks', quoteController.getAllTasks);
router.post('/getTask', quoteController.getTask);
router.post('/createTask', quoteController.createTask);
router.put('/updateTask', quoteController.updateTask);
router.delete('/deleteTask/:id', quoteController.deleteTask);
router.put('/doneTask', quoteController.doneTask);

module.exports = router;