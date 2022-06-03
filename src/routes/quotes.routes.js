const express = require('express');
const router = express.Router();
const quoteController = require('../controllers/quotes.controller');

router.get('/count', quoteController.count);
router.get('/get', quoteController.getAll);
router.get('/getQuotesByLead/:id', quoteController.getQuotesByLead);
router.post('/get', quoteController.get);
router.get('/details/:id', quoteController.getDetail);
router.post('/create', quoteController.create);
router.put('/update', quoteController.update);
router.put('/convert', quoteController.convert);
router.put('/remove', quoteController.remove);
router.post('/getEntryDoors', quoteController.getEntryDoors);
router.put('/updateEntryDoor', quoteController.updateEntryDoor);
router.post('/addEntryDoor', quoteController.addEntryDoor);
router.delete('/removeEntryDoor/:id', quoteController.removeEntryDoor);
router.post('/getWindows', quoteController.getWindows);
router.post('/addWindow', quoteController.addWindow);
router.put('/updateWindow', quoteController.updateWindow);
router.delete('/removeWindow/:id', quoteController.removeWindow);
router.post('/getFrameOuts', quoteController.getFrameOuts);
router.post('/addFrameOut', quoteController.addFrameOut);
router.put('/updateFrameOut', quoteController.updateFrameOut);
router.delete('/removeFrameOut/:id', quoteController.removeFrameOut);
router.post('/getOverheadDoors', quoteController.getOverheadDoors);
router.post('/addOverheadDoor', quoteController.addOverheadDoor);
router.put('/updateOverheadDoor', quoteController.updateOverheadDoor);
router.delete('/removeOverheadDoor/:id', quoteController.removeOverheadDoor);
router.post('/getExtraPanels', quoteController.getExtraPanels);
router.post('/addExtraPanel', quoteController.addExtraPanel);
router.put('/updateExtraPanel', quoteController.updateExtraPanel);
router.delete('/removeExtraPanel/:id', quoteController.removeExtraPanel);

router.get('/getTasks/:id', quoteController.getTasks);
router.get('/getAllTasks', quoteController.getAllTasks);
router.get('/getCustomAllTasks', quoteController.getCustomAllTasks);
router.get('/getTasksByLead/:id', quoteController.getTasksByLead);
router.post('/getTask', quoteController.getTask);
router.post('/createTask', quoteController.createTask);
router.put('/updateTask', quoteController.updateTask);
router.delete('/deleteTask/:id', quoteController.deleteTask);
router.put('/doneTask', quoteController.doneTask);


module.exports = router;