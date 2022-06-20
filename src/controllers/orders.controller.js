const pool = require('../settings/db');
const helpers = require('./helpers');
const quoteController = require('./quotes.controller');

const ordersController = {};

// Count
ordersController.count = async(req, res) => {
    const query = "SELECT COUNT(*) as count FROM orders WHERE removed = 0"
    try {
        const response = await pool.query(query);
        res.json(response[0]);
    } catch (e) {
        console.error(e);
        return res.status(401).send('There is a problem to show the information');
    }
}

// Get All orders
ordersController.getAll = async(req, res) => {
    const query = 'SELECT o.id, o.idQuote, q.quoteName,  l.fullname, o.statusOrder, o.createdOn, o.modifiedOn, u.name, u.surname, q.subTotal, q.downpayment, q.grandTotal FROM orders o INNER JOIN quotes q ON o.idQuote = q.id INNER JOIN leads l ON q.idLead = l.id INNER JOIN users u ON l.owner = u.id WHERE o.removed = 0';
    try {
        const response = await pool.query(query);
        return res.json(response);
    } catch (e) {
        console.error(e);
        res.status(401).send('There is a problem to show the information');
    }
}

// Get Order (Post)
ordersController.get = async(req, res) => {
    const id = req.body.id;
    const query = `SELECT * FROM orders WHERE id = ${id}`;
    try {
        const response = await pool.query(query);
        return res.json(response[0]);
    } catch (e) {
        console.error(e);
        res.status(401).send('There is a problem to show the information');
    }
}

// Get Detail Order (Get)
ordersController.getDetails = async(req, res) => {
    const id = req.params.id;
    const query = `SELECT o.id, o.idQuote, q.idLead, q.buildingType, q.width, q.length, q.height, q.anchors, q.drawings, q.frameGauge, q.certification, q.certificationType, q.roofType, q.extraBraces, q.extraBow, q.roofGauge, q.roofPitch, q.wallPanelGauge, q.panelDirection, q.wainscoate, q.leftSide, q.rightSide, q.coloredScrews, q.frontEnd, q.backEnd, q.extraEnd, q.buildOverFee, q.delivery, q.insulation, q.instalation, q.degreeCorners, q.roofColor, q.trimColor, q.sidesColor, q.endsColor, q.wainscoateColor, q.roofColorCode, q.trimColorCode, q.sidesColorCode, q.endsColorCode, q.wainscoateColorCode FROM orders o RIGHT JOIN quotes q ON o.idQuote = q.id WHERE o.id = ${id}`;
    try {
        const response = await pool.query(query);
        return res.json(response[0]);
    } catch (e) {
        console.error(e);
        res.status(401).send('There is a problem to show the information');
    }
}

// Create Order
ordersController.create = async(req, res) => {
    let idQuote = null;
    order = req;
    try {
        quoteController.createOrder(order, res);
        try {
            idQuote = await quoteController.maxId();
            const queryUpdate = `UPDATE quotes set statusQuote = 'Converted in Order', isAnOrder = 1 WHERE id = ${idQuote}`;
            const responseUpdate = await pool.query(queryUpdate);
            const newOrder = {
                idQuote: idQuote,
                statusOrder: 'Generated'
            }
            const query = 'INSERT INTO orders SET ?';
            const response = await pool.query(query, newOrder);
            return res.json({
                'status': 'Quote converted in Order and Order created'
            });
        } catch (e) {
            const queryUndo = [
                `DELETE FROM quotes WHERE id = ${idQuote}`,
                `DELETE FROM quoteEntryDoors WHERE idQuote = ${idQuote}`,
                `DELETE FROM quoteExtraPanels WHERE idQuote = ${idQuote}`,
                `DELETE FROM quoteFrameOuts WHERE idQuote = ${idQuote}`,
                `DELETE FROM quoteOverheadDoors WHERE idQuote = ${idQuote}`,
                `DELETE FROM quoteWindows WHERE idQuote = ${idQuote}`
            ];
            for (let i = 0; i < queryUndo.length; i++) {
                const response = await pool.query(queryUndo[i])
            }
        }
    } catch (e) {
        console.error(e);
        return res.status(401).send('The Order could not be saved');
    }
}

// Update order
ordersController.update = async(req, res) => {
    try {
        await quoteController.update(req, res)
        return res.json({
            'status': 'Order and quote updated'
        });
    } catch (e) {
        console.error(e.error);
        return res.status(401).send('Order and quote could not be updated');
    }
}

// Remove order
ordersController.remove = async(req, res) => {
    const {
        id,
        idQuote
    } = req.body;
    const queryOrder = `UPDATE orders SET removed = 1 where id = ${id}`;
    const queryQuote = `UPDATE quotes SET removed = 1 where id = ${idQuote}`;
    try {
        const response1 = pool.query(queryOrder);
        const response2 = pool.query(queryQuote);
        return res.json({
            'status': 'Order and quote removed'
        })
    } catch (e) {
        console.error(e);
        res.status(401).send('Order and quote could not be removed');
    }
}

module.exports = ordersController;