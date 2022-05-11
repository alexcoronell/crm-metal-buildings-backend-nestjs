const pool = require('../settings/db');
const helpers = require('./helpers');

const quotesController = {};

// Get All Quotes
quotesController.getAll = async(req, res) => {
    const query = 'SELECT * from quotes WHERE removed = 0';
    try {
        const response = await pool.query(query);
        res.json(response);
    } catch (e) {
        console.error(e.error);
        return res.status(401).send('There is a problem to show the information');
    }
}

// Get Quote (POST)
quotesController.get = async(req, res) => {
    id = req.body.id;
    const query = `SELECT * from quotes WHERE removed = 0 AND id = ${id}`;
    try {
        const response = await pool.query(query);
        res.json(response);
    } catch (e) {
        console.error(e.error);
        return res.status(401).send('There is a problem to show the information');
    }
}

// Get Quote (GET)
quotesController.getDetail = async(req, res) => {
    id = req.params.id;
    const query = `SELECT * from quotes WHERE removed = 0 AND id = ${id}`;
    try {
        const response = await pool.query(query);
        res.json(response);
    } catch (e) {
        console.error(e.error);
        return res.status(401).send('There is a problem to show the information');
    }
}

// Create Quote
quotesController.create = async(req, res) => {
    const newQuote = {
        idLead,
        quoteName,
        idCustomer,
        subTotal,
        downPayment,
        grandTotal,
        width,
        length,
        height,
        roofType,
        anchors,
        drawings,
        frameGauge,
        certification,
        certificationType,
        roofGauge,
        roofPitch,
        extraBraces,
        extraBow,
        wallPanelGauge,
        panelDirection,
        wainscoate,
        leftSide,
        rightSide,
        coloredScrews,
        frontEnd,
        backEnd,
        extraEnd,
        entryDoor,
        windows,
        frameOut,
        overheadDoor,
        extraPanels,
        buildOverFee,
        insulation,
        degreeCorners,
        delivery,
        instalation
    } = req.body;
    const query = `INSERT INTO quotes SET ?`;
    try {
        const response = await pool.query(query, newQuote);
        console.log('Quote saved')
        return res.json({
            'status': 'Quote saved'
        })
    } catch (e) {
        console.error(e.error)
        return res.status(401).send('The quote could not be created')
    }
}

// Update Quote
quotesController.update = async(req, res) => {
    const {
        id,
        quoteName,
        subTotal,
        downPayment,
        grandTotal,
        width,
        length,
        height,
        roofType,
        anchors,
        drawings,
        frameGauge,
        certification,
        certificationType,
        roofGauge,
        roofPitch,
        extraBraces,
        extraBow,
        wallPanelGauge,
        panelDirection,
        wainscoate,
        leftSide,
        rightSide,
        coloredScrews,
        frontEnd,
        backEnd,
        extraEnd,
        entryDoor,
        windows,
        frameOut,
        overheadDoor,
        extraPanels,
        buildOverFee,
        insulation,
        degreeCorners,
        delivery,
        instalation
    } = req.body;
    const query = `UPDATE quotes SET quoteName = ${quoteName}, subTotal = ${subTotal}, downPayment = ${downPayment}, grandTotal = ${grandTotal}, width = ${width},
    length = '${length}', height = '${height}', roofType = '${roofType}', anchors = '${anchors}', drawings = '${drawings}', frameGauge = '${frameGauge}', certification = ${certification}, certificationType = '${certificationType}', roofGauge '${roofGauge}', roofPitch = '${roofPitch}', extraBraces = '${extraBraces}', extraBow = '${extraBow}', wallPanelGauge = '${wallPanelGauge}', panelDirection = '${panelDirection}', wainscoate = '${wainscoate}', leftSide = '${leftSide}', rightSide = '${rightSide}', coloredScrews = ${coloredScrews}, frontEnd = '${frontEnd}', backEnd = '${backEnd}', extraEnd = '${extraEnd}', entryDoor = '${entryDoor}', windows = '${windows}', frameOut = '${frameOut}', overheadDoor = '${overheadDoor}', extraPanels = '${extraPanels}', buildOverFee = '${buildOverFee}', insulation = '${insulation}', degreeCorners = '${degreeCorners}', delivery = ${delivery}, instalation = ${instalation}  WHERE id = ${id}`;
    try {
        const response = await pool.query(query);
        console.log('Quote updated')
        return res.json({
            'status': 'Quote updated'
        })
    } catch (e) {
        console.error(e.error)
        return res.status(401).send('The quote could not be updated');
    }
}

// Remove Quote
quotesController.remove = async(req, res) => {
    const id = req.body.id;
    const query = `UPDATE quotes SET removed = 1 WHERE id = ${id}`;
    try {
        const response = await pool.query(query);
        const queryRemoveDetails = `UPDATE quote_delail removed = 1 WHERE id_quote = ${id}`
        try {
            const response = await pool.query(queryRemoveDetails);
            console.log('Quote removed')
            return res.json({
                'status': 'Quote removed'
            })
        } catch (e) {
            const queryUndo = `UPDATE quotes SET removed = 0 WHERE id = ${id}`
            const response = pool.query(queryUndo);
            console.error(e.error);
            return res.status(401).send("The quote could not be removed")
        }
    } catch (e) {
        console.error(e.error);
        return res.status(401).send("The quote could not be removed")
    }
}

module.exports = quotesController;