const pool = require('../settings/db');
const helpers = require('./helpers');

const quotesController = {};

// Get count quotes not removed
quotesController.count = async(req, res) => {
    const query = "SELECT COUNT(*) as count FROM quotes WHERE removed = 0"
    try {
        const response = await pool.query(query);
        res.json(response[0]);
    } catch (e) {
        console.error(e);
        return res.status(401).send('There is a problem to show the information');
    }
}

// Get All Quotes
quotesController.getAll = async(req, res) => {
    const query = 'SELECT q.id, q.idLead, q.quoteName, l.fullname, q.statusQuote, q.createdOn, q.modifiedOn, q.subTotal, q.downPayment, q.grandTotal, l.owner, u.name, u.surname FROM quotes q INNER JOIN leads l ON q.idLead = l.id INNER JOIN users u ON l.owner = u.id WHERE q.removed = 0 and isAnOrder = 0';
    try {
        const response = await pool.query(query);
        res.json(response);
    } catch (e) {
        console.error(e.error);
        return res.status(401).send('There is a problem to show the information');
    }
}

quotesController.getQuotesByLead = async(req, res) => {
    const idLead = req.params.id;
    const query = `SELECT id, quoteName, statusQuote, createdOn, modifiedOn, grandTotal FROM quotes WHERE idLead = ${idLead}`;
    try {
        const response = await pool.query(query);
        res.json(response);
    } catch (e) {
        console.error(e);
        return res.status(401).send('There is a problem to show the information');
    }
}

// Get Max ID
quotesController.maxId = async(req, res) => {
    const query = "SELECT MAX(id) AS id FROM quotes";
    try {
        const response = await pool.query(query);
        const idLead = response[0].id;
        return idLead;
    } catch (e) {
        console.error(e);
        return res.status(401).send('There is a problem to show the information');
    }
}

// Get Quote (POST)
quotesController.get = async(req, res) => {
    id = req.body.id;
    const query = `SELECT * from quotes WHERE removed = 0 AND id = ${id}`;
    try {
        const response = await pool.query(query);
        res.json(response[0]);
    } catch (e) {
        console.error(e);
        return res.status(401).send('There is a problem to show the information');
    }
}

// Get Quote (GET)
quotesController.getDetail = async(req, res) => {
    id = req.params.id;
    const query = `SELECT * from quotes WHERE removed = 0 AND id = ${id}`;
    try {
        const response = await pool.query(query);
        res.json(response[0]);
    } catch (e) {
        console.error(e.error);
        return res.status(401).send('There is a problem to show the information');
    }
}

// Create Quote
quotesController.create = async(req, res) => {
    let idQuote = 0;
    let newQuote = {}
    newQuote.idLead = req.body.idLead;
    newQuote.quoteName = req.body.quoteName;
    newQuote.buildingType = req.body.buildingType;
    newQuote.width = req.body.width;
    newQuote.length = req.body.length;
    newQuote.height = req.body.height;
    newQuote.roofType = req.body.roofType;
    newQuote.anchors = req.body.anchors;
    newQuote.drawings = req.body.drawings;
    newQuote.frameGauge = req.body.frameGauge;
    newQuote.certification = req.body.certification;
    newQuote.certificationType = req.body.certificationType;
    newQuote.roofGauge = req.body.roofGauge;
    newQuote.roofPitch = req.body.roofPitch;
    newQuote.extraBraces = req.body.extraBraces;
    newQuote.extraBow = req.body.extraBow;
    newQuote.wallPanelGauge = req.body.wallPanelGauge;
    newQuote.panelDirection = req.body.panelDirection;
    newQuote.wainscoate = req.body.wainscoate;
    newQuote.leftSide = req.body.leftSide;
    newQuote.rightSide = req.body.rightSide;
    newQuote.coloredScrews = req.body.coloredScrews;
    newQuote.frontEnd = req.body.frontEnd;
    newQuote.backEnd = req.body.backEnd;
    newQuote.extraEnd = req.body.extraEnd;
    newQuote.buildOverFee = req.body.buildOverFee;
    newQuote.insulation = req.body.insulation;
    newQuote.degreeCorners = req.body.degreeCorners;
    newQuote.delivery = req.body.delivery;
    newQuote.instalation = req.body.instalation;
    newQuote.roofColor = req.body.roofColor;
    newQuote.trimColor = req.body.trimColor;
    newQuote.sidesColor = req.body.sidesColor;
    newQuote.endsColor = req.body.endsColor;
    newQuote.wainscoateColor = req.body.wainscoateColor;
    newQuote.certification = newQuote.certification == true ? 1 : 0;
    newQuote.wainscoate = newQuote.wainscoate == true ? 1 : 0;
    newQuote.coloredScrews = newQuote.coloredScrews == true ? 1 : 0;
    newQuote.delivery = newQuote.delivery == true ? 1 : 0;
    newQuote.instalation = newQuote.instalation == true ? 1 : 0;

    // Price variables
    newQuote.buildingAmount = req.body.buildingAmount == null ? 0 : req.body.buildingAmount;
    newQuote.manufacturerDiscount = req.body.manufacturerDiscount == null ? 0 : req.body.manufacturerDiscount;
    newQuote.dealerDeposit = req.body.dealerDeposit == null ? 0 : req.body.dealerDeposit;
    newQuote.cardProcessingFee = req.body.cardProcessingFee == null ? 0 : req.body.cardProcessingFee;
    newQuote.gravy = req.body.gravy == null ? 0 : req.body.grandTotal;
    newQuote.salesTax = req.body.salesTax == null ? 0 : req.body.salesTax;
    newQuote.aditionalCharges = req.body.aditionalCharges == null ? 0 : req.body.aditionalCharges;

    // Calcs
    newQuote.subTotal = newQuote.buildingAmount - newQuote.manufacturerDiscount;
    newQuote.downpayment = newQuote.dealerDeposit + newQuote.cardProcessingFee + newQuote.gravy;
    newQuote.subTotalDeposit = newQuote.subTotal - newQuote.dealerDeposit;
    newQuote.dueUponInstallation = newQuote.subTotalDeposit + newQuote.salesTax + newQuote.cardProcessingFee;
    newQuote.grandTotal = newQuote.dueUponInstallation + newQuote.downpayment;

    const entryDoor = req.body.entryDoor == undefined ? [] : req.body.entryDoor;
    const windows = req.body.windows == undefined ? [] : req.body.windows;
    const frameOut = req.body.frameOut == undefined ? [] : req.body.frameOut;
    const overheadDoor = req.body.overheadDoor == undefined ? [] : req.body.overheadDoor;
    const extraPanels = req.body.extraPanels == undefined ? [] : req.body.extraPanels;

    const query = `INSERT INTO quotes SET ?`;
    const queryEntryDoors = 'INSERT INTO quoteEntryDoors SET ?';
    const queryWindows = 'INSERT INTO quoteWindows SET ?';
    const queryFrameOut = 'INSERT INTO quoteFrameOuts SET ?';
    const queryOverheadDoors = 'INSERT INTO quoteOverheadDoors SET ?';
    const queryExtraPanels = 'INSERT INTO quoteExtraPanels SET ?';
    try {
        const response = await pool.query(query, newQuote);
        idQuote = response.insertId;
        if (entryDoor.length > 0) {
            for (let i = 0; i < entryDoor.length; i++) {
                entryDoor[i].idQuote = idQuote;
                const responseAccesories = await pool.query(queryEntryDoors, entryDoor[i])
            }
        }
        if (windows.length > 0) {
            for (let i = 0; i < windows.length; i++) {
                windows[i].idQuote = idQuote;
                const responseAccesories = await pool.query(queryWindows, windows[i])
            }
        }
        if (frameOut.length > 0) {
            for (let i = 0; i < frameOut.length; i++) {
                frameOut[i].idQuote = idQuote;
                const responseAccesories = await pool.query(queryFrameOut, frameOut[i])
            }
        }
        if (overheadDoor.length > 0) {
            for (let i = 0; i < overheadDoor.length; i++) {
                overheadDoor[i].idQuote = idQuote;
                const responseAccesories = await pool.query(queryOverheadDoors, overheadDoor[i])
            }
        }
        if (extraPanels.length > 0) {
            for (let i = 0; i < extraPanels.length; i++) {
                extraPanels[i].idQuote = idQuote;
                const responseAccesories = await pool.query(queryExtraPanels, extraPanels[i])
            }
        }

        return res.json({
            'status': 'Quote Saved'
        });
    } catch (e) {
        console.error(e);
        const queryUndo = `DELETE FROM quotes WHERE id = ${idQuote}`;
        const response = await pool.query(queryUndo);
        return res.status(401).send('The quote could not be created')
    }
}

// Create Quote
quotesController.createOrder = async(req, res) => {
    let idQuote = 0;
    let newQuote = {}
    newQuote.idLead = req.body.idLead;
    newQuote.quoteName = req.body.quoteName;
    newQuote.buildingType = req.body.buildingType;
    newQuote.width = req.body.width;
    newQuote.length = req.body.length;
    newQuote.height = req.body.height;
    newQuote.roofType = req.body.roofType;
    newQuote.anchors = req.body.anchors;
    newQuote.drawings = req.body.drawings;
    newQuote.frameGauge = req.body.frameGauge;
    newQuote.certification = req.body.certification;
    newQuote.certificationType = req.body.certificationType;
    newQuote.roofGauge = req.body.roofGauge;
    newQuote.roofPitch = req.body.roofPitch;
    newQuote.extraBraces = req.body.extraBraces;
    newQuote.extraBow = req.body.extraBow;
    newQuote.wallPanelGauge = req.body.wallPanelGauge;
    newQuote.panelDirection = req.body.panelDirection;
    newQuote.wainscoate = req.body.wainscoate;
    newQuote.leftSide = req.body.leftSide;
    newQuote.rightSide = req.body.rightSide;
    newQuote.coloredScrews = req.body.coloredScrews;
    newQuote.frontEnd = req.body.frontEnd;
    newQuote.backEnd = req.body.backEnd;
    newQuote.extraEnd = req.body.extraEnd;
    newQuote.buildOverFee = req.body.buildOverFee;
    newQuote.insulation = req.body.insulation;
    newQuote.degreeCorners = req.body.degreeCorners;
    newQuote.delivery = req.body.delivery;
    newQuote.instalation = req.body.instalation;

    newQuote.roofColor = req.body.roofColor;
    newQuote.trimColor = req.body.trimColor;
    newQuote.sidesColor = req.body.sidesColor;
    newQuote.endsColor = req.body.endsColor;
    newQuote.wainscoateColor = req.body.wainscoateColor;

    newQuote.roofColorCode = req.body.roofColorCode;
    newQuote.trimColorCode = req.body.trimColorCode;
    newQuote.sidesColorCode = req.body.sidesColorCode;
    newQuote.endsColorCode = req.body.endsColorCode;
    newQuote.wainscoateColorCode = req.body.wainscoateColorCode;

    newQuote.certification = newQuote.certification == true ? 1 : 0;
    newQuote.wainscoate = newQuote.wainscoate == true ? 1 : 0;
    newQuote.coloredScrews = newQuote.coloredScrews == true ? 1 : 0;
    newQuote.delivery = newQuote.delivery == true ? 1 : 0;
    newQuote.instalation = newQuote.instalation == true ? 1 : 0;

    // Price variables
    newQuote.buildingAmount = req.body.buildingAmount == null ? 0 : req.body.buildingAmount;
    newQuote.manufacturerDiscount = req.body.manufacturerDiscount == null ? 0 : req.body.manufacturerDiscount;
    newQuote.dealerDeposit = req.body.dealerDeposit == null ? 0 : req.body.dealerDeposit;
    newQuote.cardProcessingFee = req.body.cardProcessingFee == null ? 0 : req.body.cardProcessingFee;
    newQuote.gravy = req.body.gravy == null ? 0 : req.body.grandTotal;
    newQuote.salesTax = req.body.salesTax == null ? 0 : req.body.salesTax;
    newQuote.aditionalCharges = req.body.aditionalCharges == null ? 0 : req.body.aditionalCharges;

    // Calcs
    newQuote.subTotal = newQuote.buildingAmount - newQuote.manufacturerDiscount;
    newQuote.downpayment = newQuote.dealerDeposit + newQuote.cardProcessingFee + newQuote.gravy;
    newQuote.subTotalDeposit = newQuote.subTotal - newQuote.dealerDeposit;
    newQuote.dueUponInstallation = newQuote.subTotalDeposit + newQuote.salesTax + newQuote.cardProcessingFee;
    newQuote.grandTotal = newQuote.dueUponInstallation + newQuote.downpayment;

    const entryDoor = req.body.entryDoor == undefined ? [] : req.body.entryDoor;
    const windows = req.body.windows == undefined ? [] : req.body.windows;
    const frameOut = req.body.frameOut == undefined ? [] : req.body.frameOut;
    const overheadDoor = req.body.overheadDoor == undefined ? [] : req.body.overheadDoor;
    const extraPanels = req.body.extraPanels == undefined ? [] : req.body.extraPanels;

    const query = `INSERT INTO quotes SET ?`;
    const queryEntryDoors = 'INSERT INTO quoteEntryDoors SET ?';
    const queryWindows = 'INSERT INTO quoteWindows SET ?';
    const queryFrameOut = 'INSERT INTO quoteFrameOuts SET ?';
    const queryOverheadDoors = 'INSERT INTO quoteOverheadDoors SET ?';
    const queryExtraPanels = 'INSERT INTO quoteExtraPanels SET ?';
    try {
        const response = await pool.query(query, newQuote);
        idQuote = response.insertId;
        if (entryDoor.length > 0) {
            for (let i = 0; i < entryDoor.length; i++) {
                entryDoor[i].idQuote = idQuote;
                const responseAccesories = await pool.query(queryEntryDoors, entryDoor[i])
            }
        }
        if (windows.length > 0) {
            for (let i = 0; i < windows.length; i++) {
                windows[i].idQuote = idQuote;
                const responseAccesories = await pool.query(queryWindows, windows[i])
            }
        }
        if (frameOut.length > 0) {
            for (let i = 0; i < frameOut.length; i++) {
                frameOut[i].idQuote = idQuote;
                const responseAccesories = await pool.query(queryFrameOut, frameOut[i])
            }
        }
        if (overheadDoor.length > 0) {
            for (let i = 0; i < overheadDoor.length; i++) {
                overheadDoor[i].idQuote = idQuote;
                const responseAccesories = await pool.query(queryOverheadDoors, overheadDoor[i])
            }
        }
        if (extraPanels.length > 0) {
            for (let i = 0; i < extraPanels.length; i++) {
                extraPanels[i].idQuote = idQuote;
                const responseAccesories = await pool.query(queryExtraPanels, extraPanels[i])
            }
        }

        return 'Quote created'
    } catch (e) {
        console.error(e);
        const queryUndo = `DELETE FROM quotes WHERE id = ${idQuote}`;
        const response = await pool.query(queryUndo);
        return res.status(401).send('The quote could not be created')
    }
}

// Update Quote
quotesController.update = async(req, res) => {
    console.log(req.body);
    const id = req.body.id;
    const idLead = req.body.idLead;
    const quoteName = req.body.quoteName;
    const buildingType = req.body.buildingType;
    const width = req.body.width;
    const length = req.body.length;
    const height = req.body.height;
    const roofType = req.body.roofType;
    const anchors = req.body.anchors;
    const drawings = req.body.drawings;
    const frameGauge = req.body.frameGauge;
    const certification = req.body.certification == true ? 1 : 0;
    const certificationType = req.body.certificationType;
    const roofGauge = req.body.roofGauge;
    const roofPitch = req.body.roofPitch;
    const extraBraces = req.body.extraBraces;
    const extraBow = req.body.extraBow;
    const wallPanelGauge = req.body.wallPanelGauge;
    const panelDirection = req.body.panelDirection;
    const wainscoate = req.body.wainscoate == true ? 1 : 0;
    const leftSide = req.body.leftSide;
    const rightSide = req.body.rightSide;
    const coloredScrews = req.body.coloredScrews == true ? 1 : 0;
    const frontEnd = req.body.frontEnd;
    const backEnd = req.body.backEnd;
    const extraEnd = req.body.extraEnd;
    const buildOverFee = req.body.buildOverFee;
    const insulation = req.body.insulation;
    const degreeCorners = req.body.degreeCorners;
    const delivery = req.body.delivery == true ? 1 : 0;
    const instalation = req.body.instalation == true ? 1 : 0;

    // Color Variables
    const roofColor = req.body.roofColor;
    const trimColor = req.body.trimColor;
    const sidesColor = req.body.sidesColor;
    const endsColor = req.body.endsColor;
    const wainscoateColor = req.body.wainscoateColor;
    const roofColorCode = req.body.roofColorCode;
    const trimColorCode = req.body.trimColorCode;
    const sidesColorCode = req.body.sidesColorCode;
    const endsColorCode = req.body.endsColorCode;
    const wainscoateColorCode = req.body.wainscoateColorCode;

    // Price variables
    const buildingAmount = req.body.buildingAmount == null ? 0 : req.body.buildingAmount;
    const manufacturerDiscount = req.body.manufacturerDiscount == null ? 0 : req.body.manufacturerDiscount;
    const dealerDeposit = req.body.dealerDeposit == null ? 0 : req.body.dealerDeposit;
    const cardProcessingFee = req.body.cardProcessingFee == null ? 0 : req.body.cardProcessingFee;
    const gravy = req.body.gravy == null ? 0 : req.body.grandTotal;
    const salesTax = req.body.salesTax == null ? 0 : req.body.salesTax;
    const aditionalCharges = req.body.aditionalCharges == null ? 0 : req.body.aditionalCharges;

    // Calcs
    const subTotal = buildingAmount - manufacturerDiscount;
    const downpayment = dealerDeposit + cardProcessingFee + gravy;
    const subTotalDeposit = subTotal - dealerDeposit;
    const dueUponInstallation = subTotalDeposit + salesTax + cardProcessingFee;
    const grandTotal = dueUponInstallation + downpayment;

    const query = `UPDATE quotes SET quoteName = '${quoteName}', buildingType = '${buildingType}', width = ${width}, length = ${length}, height = ${height}, roofType = '${roofType}', anchors = '${anchors}', drawings = '${drawings}', frameGauge = '${frameGauge}', certification = ${certification}, certificationType = '${certificationType}', roofGauge = '${roofGauge}', roofPitch = '${roofPitch}', extraBraces = "${extraBraces}", extraBow = "${extraBow}", wallPanelGauge = '${wallPanelGauge}', panelDirection = '${panelDirection}', wainscoate = ${wainscoate}, leftSide = '${leftSide}', rightSide = '${rightSide}', coloredScrews = ${coloredScrews}, frontEnd = '${frontEnd}', backEnd = '${backEnd}', extraEnd = '${extraEnd}', buildOverFee = '${buildOverFee}', insulation = '${insulation}', degreeCorners = '${degreeCorners}', delivery = ${delivery}, instalation = ${instalation}, roofColor = '${roofColor}', trimColor = '${trimColor}', sidesColor = '${sidesColor}', endsColor = '${endsColor}', wainscoateColor = '${wainscoateColor}', roofColorCode = '${roofColorCode}', trimColorCode = '${trimColorCode}', sidesColorCode = '${sidesColorCode}', endsColorCode = '${endsColorCode}', wainscoateColorCode = '${wainscoateColorCode}',buildingAmount = ${buildingAmount}, manufacturerDiscount = ${manufacturerDiscount}, dealerDeposit = ${dealerDeposit}, cardProcessingFee = ${cardProcessingFee}, gravy = ${gravy}, salesTax = ${salesTax}, aditionalCharges = ${aditionalCharges}, subTotal = ${subTotal}, downpayment = ${downpayment}, subTotalDeposit = ${subTotalDeposit}, dueUponInstallation = ${dueUponInstallation}, grandTotal = ${grandTotal}  WHERE id = ${id}`;
    try {
        const response = await pool.query(query);
        console.log('Quote updated')
        return res.json({
            'status': 'Quote updated'
        })
    } catch (e) {
        console.error(e)
        return res.status(401).send('The quote could not be updated');
    }
}

// Convert to Order
quotesController.convert = async(req, res) => {
    const id = req.body.id;
    const query = `UPDATE quotes SET statusQuote = 'Converted in Order', isAnOrder = 1 WHERE id = ${id}`;
    try {
        const response = await pool.query(query);
        newOrder = {};
        newOrder.idQuote = id;
        newOrder.statusOrder = 'Generated';
        const createOrderQuery = `INSERT INTO orders SET ?`;
        try {
            const response = await pool.query(createOrderQuery, newOrder)
            return res.json({
                'status': 'Quote converted in Order'
            })
        } catch (e) {
            const queryUndo = `UPDATE quotes SET statusQuote = 'Generated', isAnOrder = 0 WHERE id = ${id}`;
            console.error(e);
            return res.status(401).send('The Quote could not be converted in order');
        }
    } catch (e) {
        console.error(e);
        return res.status(401).send('The Quote could not be converted in order');
    }
}

// Remove Quote
quotesController.remove = async(req, res) => {
    const id = req.body.id;
    const query = `UPDATE quotes SET removed = 1 WHERE id = ${id}`;
    try {
        const response = await pool.query(query);
        const queryRemoveDetails = `UPDATE quote_delail removed = 1 WHERE id_quote = ${id}`;
        console.log('Quote removed')
        return res.json({
            'status': 'Quote removed'
        })
    } catch (e) {
        console.error(e);
        return res.status(401).send("The quote could not be removed")
    }
}

// Get Entry Doors
quotesController.getEntryDoors = async(req, res) => {
    const idQuote = req.body.id;
    const query = `SELECT * FROM quoteEntryDoors WHERE idQuote = ${idQuote}`
    try {
        const response = await pool.query(query);
        res.json(response);
    } catch (e) {
        console.error(e.error);
        return res.status(401).send('There is a problem to show the information');
    }
}

// Add / Create Entry Door
quotesController.addEntryDoor = async(req, res) => {
    let newAccessorie = {};
    newAccessorie.idQuote = req.body.idQuote;
    newAccessorie.description = req.body.description;
    newAccessorie.quantity = req.body.quantity;
    const query = 'INSERT INTO quoteEntryDoors SET ?';
    try {
        const response = pool.query(query, newAccessorie);
        return res.json({
            'status': 'Entry door added'
        })
    } catch (e) {
        console.error(e.error);
        return res.status(401).send('Entry door could not be added');
    }
}

// Update Entry Door
quotesController.updateEntryDoor = async(req, res) => {
    const {
        id,
        quantity
    } = req.body;
    const query = `UPDATE quoteEntryDoors SET quantity = ${quantity} WHERE id = ${id}`;
    try {
        const response = await pool.query(query);
        res.json({
            'status': 'Entry door updated'
        });
    } catch (e) {
        console.error(e.error);
        return res.status(401).send('Entry Door could not be updated');
    }
}

// Remove Entry Door
quotesController.removeEntryDoor = async(req, res) => {
    const {
        id
    } = req.params;
    const query = `DELETE FROM quoteEntryDoors WHERE id = ${id}`;
    try {
        const response = await pool.query(query);
        console.log('Entry Door removed')
        res.json({
            'status': 'Entry Door removed'
        });
    } catch (e) {
        console.error(e.error);
        return res.status(401).send('Entry Door could not be removed');
    }
}

// Get Windows
quotesController.getWindows = async(req, res) => {
    const idQuote = req.body.id;
    const query = `SELECT * FROM quoteWindows WHERE idQuote = ${idQuote}`
    try {
        const response = await pool.query(query);
        res.json(response);
    } catch (e) {
        console.error(e.error);
        return res.status(401).send('There is a problem to show the information');
    }
}

// Add / Create Window
quotesController.addWindow = async(req, res) => {
    let newAccessorie = {};
    newAccessorie.idQuote = req.body.idQuote;
    newAccessorie.description = req.body.description;
    newAccessorie.quantity = req.body.quantity;
    const query = 'INSERT INTO quoteWindows SET ?';
    try {
        const response = pool.query(query, newAccessorie);
        return res.json({
            'status': 'Window added'
        })
    } catch (e) {
        console.error(e.error);
        return res.status(401).send('Window could not be added');
    }
}

// Update Window
quotesController.updateWindow = async(req, res) => {
    const {
        id,
        quantity
    } = req.body;
    const query = `UPDATE quoteWindows SET quantity = ${quantity} WHERE id = ${id}`;
    try {
        const response = await pool.query(query);
        res.json({
            'status': 'Window updated'
        });
    } catch (e) {
        console.error(e.error);
        return res.status(401).send('Window could not be updated');
    }
}

// Remove Window
quotesController.removeWindow = async(req, res) => {
    const {
        id
    } = req.params;
    const query = `DELETE FROM quoteWindows WHERE id = ${id}`;
    try {
        const response = await pool.query(query);
        console.log('Window removed')
        res.json({
            'status': 'Window removed'
        });
    } catch (e) {
        console.error(e.error);
        return res.status(401).send('Window could not be removed');
    }
}

// Get Frame Out
quotesController.getFrameOuts = async(req, res) => {
    const idQuote = req.body.id;
    const query = `SELECT * FROM quoteFrameOuts WHERE idQuote = ${idQuote}`
    try {
        const response = await pool.query(query);
        res.json(response);
    } catch (e) {
        console.error(e.error);
        return res.status(401).send('There is a problem to show the information');
    }
}

// Add / Create Frame Out
quotesController.addFrameOut = async(req, res) => {
    let newAccessorie = {};
    newAccessorie.idQuote = req.body.idQuote;
    newAccessorie.description = req.body.description;
    newAccessorie.quantity = req.body.quantity;
    const query = 'INSERT INTO quoteFrameOuts SET ?';
    try {
        const response = pool.query(query, newAccessorie);
        return res.json({
            'status': 'Frame Out added'
        })
    } catch (e) {
        console.error(e.error);
        return res.status(401).send('Frame Out could not be added');
    }
}

// Update Frame Out
quotesController.updateFrameOut = async(req, res) => {
    const {
        id,
        quantity
    } = req.body;
    const query = `UPDATE quoteFrameOuts SET quantity = ${quantity} WHERE id = ${id}`;
    try {
        const response = await pool.query(query);
        res.json({
            'status': 'Frame Out updated'
        });
    } catch (e) {
        console.error(e.error);
        return res.status(401).send('Frame Out could not be updated');
    }
}

// Remove FrameOut
quotesController.removeFrameOut = async(req, res) => {
    const {
        id
    } = req.params;
    const query = `DELETE FROM quoteFrameOuts WHERE id = ${id}`;
    try {
        const response = await pool.query(query);
        console.log('Frane Out removed')
        res.json({
            'status': 'Frane Out removed'
        });
    } catch (e) {
        console.error(e.error);
        return res.status(401).send('Frane Out could not be removed');
    }
}

// Get Overhead Doors
quotesController.getOverheadDoors = async(req, res) => {
    const idQuote = req.body.id;
    const query = `SELECT * FROM quoteOverheadDoors WHERE idQuote = ${idQuote}`
    try {
        const response = await pool.query(query);
        res.json(response);
    } catch (e) {
        console.error(e.error);
        return res.status(401).send('There is a problem to show the information');
    }
}

// Add / Create Overhead Door
quotesController.addOverheadDoor = async(req, res) => {
    let newAccessorie = {};
    newAccessorie.idQuote = req.body.idQuote;
    newAccessorie.description = req.body.description;
    newAccessorie.quantity = req.body.quantity;
    const query = 'INSERT INTO quoteOverheadDoors SET ?';
    try {
        const response = pool.query(query, newAccessorie);
        return res.json({
            'status': 'Overhead Door added'
        })
    } catch (e) {
        console.error(e.error);
        return res.status(401).send('Overhead Door could not be added');
    }
}

// Update Overhead Door
quotesController.updateOverheadDoor = async(req, res) => {
    const {
        id,
        quantity
    } = req.body;
    const query = `UPDATE quoteOverheadDoors SET quantity = ${quantity} WHERE id = ${id}`;
    try {
        const response = await pool.query(query);
        res.json({
            'status': 'Overhead Door updated'
        });
    } catch (e) {
        console.error(e.error);
        return res.status(401).send('Overhead Door could not be updated');
    }
}

// Remove Overhead Door
quotesController.removeOverheadDoor = async(req, res) => {
    const {
        id
    } = req.params;
    const query = `DELETE FROM quoteOverheadDoors WHERE id = ${id}`;
    try {
        const response = await pool.query(query);
        console.log('Overhead Door removed')
        res.json({
            'status': 'Overhead Door removed'
        });
    } catch (e) {
        console.error(e.error);
        return res.status(401).send('Overhead Door could not be removed');
    }
}

// Get Extra Panels
quotesController.getExtraPanels = async(req, res) => {
    const idQuote = req.body.id;
    const query = `SELECT * FROM quoteExtraPanels WHERE idQuote = ${idQuote}`
    try {
        const response = await pool.query(query);
        res.json(response);
    } catch (e) {
        console.error(e.error);
        return res.status(401).send('There is a problem to show the information');
    }
}

// Add / Create Extra Panel
quotesController.addExtraPanel = async(req, res) => {
    let newAccessorie = {};
    newAccessorie.idQuote = req.body.idQuote;
    newAccessorie.description = req.body.description;
    newAccessorie.quantity = req.body.quantity;
    const query = 'INSERT INTO quoteExtraPanels SET ?';
    try {
        const response = pool.query(query, newAccessorie);
        return res.json({
            'status': 'Extra Panel added'
        })
    } catch (e) {
        console.error(e.error);
        return res.status(401).send('Extra Panel could not be added');
    }
}

// Update Extra Panel
quotesController.updateExtraPanel = async(req, res) => {
    const {
        id,
        quantity
    } = req.body;
    const query = `UPDATE quoteExtraPanels SET quantity = ${quantity} WHERE id = ${id}`;
    try {
        const response = await pool.query(query);
        res.json({
            'status': 'Extra Panel updated'
        });
    } catch (e) {
        console.error(e.error);
        return res.status(401).send('Extra Panel could not be updated');
    }
}

// Remove Extra Panel
quotesController.removeExtraPanel = async(req, res) => {
    const {
        id
    } = req.params;
    const query = `DELETE FROM quoteExtraPanels WHERE id = ${id}`;
    try {
        const response = await pool.query(query);
        console.log('Extra Panel removed')
        res.json({
            'status': 'Extra Panel removed'
        });
    } catch (e) {
        console.error(e.error);
        return res.status(401).send('Extra Panel could not be removed');
    }
}

// Get All Tasks
quotesController.getAllTasks = async(req, res) => {
    const query = 'SELECT * FROM quoteTasks ORDER BY id DESC';
    try {
        const response = await pool.query(query);
        res.json(response);
    } catch (e) {
        console.error(e.error);
        return res.status(401).send('There is a problem to show the information');
    }
}

quotesController.getCustomAllTasks = async(req, res) => {
    const query = 'SELECT t.id, t.idQuote, t.createdOn, t.assignedDate, t.title, t.ready, q.quoteName, l.fullname FROM quoteTasks t INNER JOIN quotes q ON t.idQuote = q.id INNER JOIN leads l ON q.idLead = l.id ORDER BY id DESC';
    try {
        const response = await pool.query(query);
        res.json(response);
    } catch (e) {
        console.error(e.error);
        return res.status(401).send('There is a problem to show the information');
    }
}

// Get Tasks by quote
quotesController.getTasks = async(req, res) => {
    const id = req.params.id;
    const query = `SELECT * FROM quoteTasks WHERE idQuote = ${id}`;
    try {
        const response = await pool.query(query);
        res.json(response);
    } catch (e) {
        console.error(e.error);
        return res.status(401).send('There is a problem to show the information');
    }
}

// Get Task By Lead
quotesController.getTasksByLead = async(req, res) => {
    const idLead = req.params.id;
    const query = `SELECT id from quotes where idLead = ${idLead}`
    try {
        const response = await pool.query(query);
        if (response.length == 0) {
            return res.status(201).send('No data')
        } else if (response.length == 1) {
            const id = response[0].id;
            const queryTasks = `SELECT * FROM quoteTasks WHERE idQuote = ${id}`
            try {
                const response = await pool.query(queryTasks);
                res.json(response);
            } catch (e) {
                console.error(e);
                return res.status(401).send('There is a problem to show the information');
            }
        } else {
            const id = response[0].id;
            let queryTasks = `SELECT * FROM quoteTasks WHERE idQuote = ${id}`;
            for (let i = 1; i < response.length; i++) {
                const currentQuote = response[i].id;
                queryTasks += ` OR idQuote = ${currentQuote}`
            }
            try {
                const response = await pool.query(queryTasks);
                res.json(response);
            } catch (e) {
                console.error(e);
                return res.status(401).send('There is a problem to show the information');
            }
        }
    } catch (e) {
        console.error(e);
        return res.status(401).send('There is a problem to show the information');
    }
}

// Get Task
quotesController.getTask = async(req, res) => {
    const id = req.body.id;
    const query = `SELECT * FROM quoteTasks WHERE id = ${id}`;
    try {
        const response = await pool.query(query);
        res.json(response[0]);
    } catch (e) {
        console.error(e);
        return res.status(401).send('There is a problem to show the information');
    }
}

// Create task
quotesController.createTask = async(req, res) => {
    const newTask = {
        idQuote,
        assignedDate,
        title,
        description
    } = req.body;

    const query = 'INSERT INTO quoteTasks SET ?';
    try {
        const response = await pool.query(query, newTask);
        return res.json({
            'status': 'Task saved'
        })
    } catch (e) {
        console.error(e.error);
        return res.status(401).send('The task could not be saved');
    }
}

// Update Task
quotesController.updateTask = async(req, res) => {
    const task = {
        id,
        idQuote,
        assignedDate,
        title,
        description
    } = req.body;
    const query = `UPDATE quoteTasks SET assignedDate = '${assignedDate}', title = '${title}', description = '${description}'`;
    try {
        const response = await pool.query(query);
        console.log('Task updated')
        return res.json({
            'status': 'Task updated'
        })
    } catch (e) {
        console.error(e.error)
        return res.status(401).send('The task could not be updated');
    }
}

quotesController.deleteTask = async(req, res) => {
    const {
        id
    } = req.params;
    const query = `DELETE FROM quoteTasks WHERE id = ${id}`;
    try {
        const responde = await pool.query(query);
        console.log('Task removed');
        return res.json({
            'status': 'Task removed'
        })
    } catch (e) {
        console.error(e)
        return res.status(401).send('The task could not be removed');
    }
}

// Done Task
quotesController.doneTask = async(req, res) => {
    const id = req.body.id;
    const query = `UPDATE quoteTasks SET ready = 1 WHERE id = ${id}`;
    try {
        const response = await pool.query(query);
        console.log('Done task')
        return res.json({
            'status': 'Done task'
        })
    } catch (e) {
        console.error(e.error)
        return res.status(401).send('The task could not be updated');
    }
}

module.exports = quotesController;