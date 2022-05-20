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

router.post('/quoteFiles', upload.single('fileTotal'), uploadsController.quoteFiles);

module.exports = router;