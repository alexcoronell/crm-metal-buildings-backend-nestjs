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
    const query = 'SELECT o.id, q.quoteName,  l.fullname, o.statusOrder, o.createdOn, o.modifiedOn, u.name, u.surname, q.subTotal, q.downpayment, q.grandTotal FROM orders o INNER JOIN quotes q ON o.idQuote = q.id INNER JOIN leads l ON q.idLead = l.id INNER JOIN users u ON l.owner = u.id WHERE o.removed = 0';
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
    const query = `SELECT * FROM orders o LEFT JOIN quotes q ON o.idQuote = q.id WHERE o.id = ${id}`;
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
    try {
        const quote = quoteController.create(req, res);
        const idquote = quote.idQuote,
            const query = `UPDATE quotes set status = 'Converted in Order' WHERE id = ${idQuote}`;
        try {
            const response = pool.query(query);
            return res.json({
                'status': 'Quote converted in Order'
            });
        } catch (e) {
            const queryUndo = [`DELETE FROM quotes WHERE id = ${idQuote}`, `DELETE FROM quoteEntryDoors WHERE idQuote = ${idQuote}`, `DELETE FROM quoteExtraPanels WHERE idQuote = ${idQuote}`, `DELETE FROM quoteFrameOuts WHERE idQuote = ${idQuote}`, `DELETE FROM quoteOverheadDoors WHERE idQuote = ${idQuote}`, `DELETE FROM quoteWindows WHERE idQuote = ${idQuote}`];
            for (let i = 0; i < 6; i++) {
                const response = pool.query(queryUndo[i])
            }
        } catch (e) {
            console.error(e);
            return res.status(401).send('The Order could not be saved');
        }
    }
}

module.exports = ordersController;