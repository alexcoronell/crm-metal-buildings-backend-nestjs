const express = require('express');
const router = express.Router();
const leadController = require('../controllers/leads.controller');

router.get('/count', leadController.count);
router.get('/get', leadController.getAll);
router.get('/getEmailLeads', leadController.getEmailLeads);
router.get('/details/:id', leadController.getDetail)
router.post('/get', leadController.get);
router.post('/getIdByEmail', leadController.getIdByEmail);
router.post('/create', leadController.create);
router.put('/update', leadController.update);
router.put('/convert', leadController.convertLead);
router.put('/changeStatus', leadController.changeStatus);
router.put('/changeOwner', leadController.changeOwner);
router.put('/remove', leadController.remove);
router.get('/getAllNotes', leadController.getAllNotes);
router.get('/getNotes/:idLead', leadController.getNotes);
router.post('/newNote', leadController.newNote);
router.put('/updateNote', leadController.updateNote);
router.delete('/removeNote/:id', leadController.removeNote);
router.post('/zipcodeData', leadController.getZipcode);
module.exports = router;