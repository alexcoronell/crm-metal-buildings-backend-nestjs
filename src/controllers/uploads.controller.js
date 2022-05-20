const pool = require('../settings/db');
const helpers = require('./helpers');

const uploadController = {};

uploadController.getQuoteFiles = async(req, res) => {
    const id = req.params.id;
    const query = `SELECT * FROM quoteFiles WHERE idQuote = ${id}`;
    try {
        const response = await pool.query(query);
        res.json(response);
    } catch (e) {
        console.error(e);
        return res.status(401).send('There is a problem to show the information');
    }
}

uploadController.getQuotePictures = async(req, res) => {
    const id = req.params.id;
    const query = `SELECT * FROM quoteFiles WHERE idQuote = ${id} and not type = 'application/pdf'`;
    try {
        const response = await pool.query(query);
        res.json(response);
    } catch (e) {
        console.error(e);
        return res.status(401).send('There is a problem to show the information');
    }
}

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