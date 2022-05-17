const pool = require('../settings/db');
const helpers = require('./helpers');

const quotesController = {};

// Get All Quotes
quotesController.getAll = async(req, res) => {
    const query = 'SELECT q.id, q.idLead, q.quoteName, l.fullname, q.statusQuote, q.createdOn, q.modifiedOn, q.subTotal, q.downPayment, q.grandTotal, l.owner, u.name, u.surname FROM quotes q INNER JOIN leads l ON q.idLead = l.id INNER JOIN users u ON l.owner = u.id WHERE q.removed = 0';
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
        res.json(response[0]);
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
    newQuote.idLead = req.body.idLead
    newQuote.quoteName = req.body.quoteName
    newQuote.buildingType = req.body.buildingType
    newQuote.width = req.body.width
    newQuote.length = req.body.length
    newQuote.height = req.body.height
    newQuote.roofType = req.body.roofType
    newQuote.anchors = req.body.anchors
    newQuote.drawings = req.body.drawings
    newQuote.frameGauge = req.body.frameGauge
    newQuote.certification = req.body.certification
    newQuote.certificationType = req.body.certificationType
    newQuote.roofGauge = req.body.roofGauge
    newQuote.roofPitch = req.body.roofPitch
    newQuote.extraBraces = req.body.extraBraces
    newQuote.extraBow = req.body.extraBow
    newQuote.wallPanelGauge = req.body.wallPanelGauge
    newQuote.panelDirection = req.body.panelDirection
    newQuote.wainscoate = req.body.wainscoate
    newQuote.leftSide = req.body.leftSide
    newQuote.rightSide = req.body.rightSide
    newQuote.coloredScrews = req.body.coloredScrews
    newQuote.frontEnd = req.body.frontEnd
    newQuote.backEnd = req.body.backEnd
    newQuote.extraEnd = req.body.extraEnd
    newQuote.buildOverFee = req.body.buildOverFee
    newQuote.insulation = req.body.insulation
    newQuote.degreeCorners = req.body.degreeCorners
    newQuote.delivery = req.body.delivery
    newQuote.instalation = req.body.instalation
    newQuote.certification = newQuote.certification == true ? 1 : 0;
    newQuote.wainscoate = newQuote.wainscoate == true ? 1 : 0;
    newQuote.coloredScrews = newQuote.coloredScrews == true ? 1 : 0;
    newQuote.delivery = newQuote.delivery == true ? 1 : 0;
    newQuote.instalation = newQuote.instalation == true ? 1 : 0;

    let entryDoor = req.body.entryDoor;
    let windows = req.body.windows;
    let frameOut = req.body.frameOut;
    let overheadDoor = req.body.overheadDoor;
    let extraPanels = req.body.extraPanels;
    const query = `INSERT INTO quotes SET ?`;
    const queryEntryDoors = 'INSERT INTO quoteEntryDoors SET ?';
    const queryWindows = 'INSERT INTO quoteWindows SET ?';
    const queryFrameOut = 'INSERT INTO quoteFrameOuts SET ?';
    const queryOverheadDoors = 'INSERT INTO quoteOverheadDoors SET ?';
    const queryExtraPanels = 'INSERT INTO quoteExtraPanels SET ?';
    try {
        const response = await pool.query(query, newQuote);
        idQuote = response.insertId;
        try {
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
        } catch (e) {
            console.error(e.error);
            const queryUndo = `DELETE FROM quotes WHERE id = ${idQuote}`
            const quoteUndo = pool.query(queryUndo)
        }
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
    let {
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

// Remove Window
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