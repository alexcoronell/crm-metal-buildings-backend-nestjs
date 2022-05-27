const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const uploadsController = require('../controllers/uploads.controller');


/****** 
 * DISK STORAGE
 ******/
const storage = multer.diskStorage({
    filename: function(res, file, cb) {
        const ext = file.originalname.split(".").pop();
        const fileName = Date.now();
        cb(null, `${fileName}.${ext}`);
    },
    destination: function(res, file, cb) {
        cb(null, path.join(__dirname, '../public/uploads/quoteFiles'));
    }
});
const upload = multer({
    storage
});

router.get('/getQuoteFiles/:id', uploadsController.getQuoteFiles);
router.get('/getQuotePictures/:id', uploadsController.getQuotePictures);
router.post('/uploadQuoteFiles', upload.single('fileTotal'), uploadsController.uploadQuoteFiles);

module.exports = router;