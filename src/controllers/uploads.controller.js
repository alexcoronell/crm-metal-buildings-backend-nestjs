const pool = require('../settings/db');
const helpers = require('./helpers');

const uploadController = {};

uploadController.uploadQuoteFiles = async(req, res) => {
    const newFile = {}
    newFile.idQuote = parseInt(req.body.idQuote);
    newFile.originalName = req.file.originalname;
    newFile.type = req.file.mimetype
    newFile.fileName = req.file.filename;
    newFile.size = req.file.size;
    const query = 'INSERT INTO quoteFiles SET ?'
    try {
        const response = await pool.query(query, newFile);
        res.json({
            'status': 'File uploaded'
        })
    } catch (e) {
        console.error(e);
        return res.status(401).send('This file could not be uploaded');
    }
}

module.exports = uploadController;