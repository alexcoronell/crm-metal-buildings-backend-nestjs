const pool = require('../settings/db');
const helpers = require('./helpers');

const quotesController = {};

// Get All Quotes
quotesController.getAll = async(req, res) => {
    const query = 'SELECT q.id, q.quote_name, l.id, l.fullname, l.email, l.zipcode, l.state, l.city, l.county, l.address, l.cellphone, l.phone, q.status, q.created_by, q.created_on, q.modified_on, q.subtotal, q.down_payment, q.grand_total, q.source, q.removed FROM quotes q INNER JOIN leads l ON q.id_lead = l.id'
    const response = await pool.query(query);
    res.json(response);
}

// Get Quote
quotesController.get = async(req, res) => {
    id = req.body.id;
    const query = `SELECT q.id, q.quote_name, l.id, l.fullname, l.email, l.zipcode, l.state, l.city, l.county, l.address, l.cellphone, l.phone, q.status, q.created_by, q.created_on, q.modified_on, q.subtotal, q.down_payment, q.grand_total, q.source, q.removed FROM quotes q INNER JOIN leads l ON q.id_lead = l.id WHERE id = ${id}`
    const response = await pool.query(query);
    res.json(response);
}

// Create Quote
quotesController.create = async(req, res) => {
    const {
        quoteName,
        idLead,
        status,
        subtotal,
        downPayment,
        grandTotal,
        source
    } = req.body;
    const query = `INSERT INTO quotes (quote_name, id_lead, status, subtotal, down_payment, grand_total, source, removed ) VALUES ('${quoteName}', '${idLead}', '${status}', '${subtotal}','${downPayment}','${grandTotal}','${source}', 0)`;
    const response = await pool.query(query);
    console.log('Quote saved')
    return res.json({
        'status': 'Quote saved'
    });
}

// Update Quote
quotesController.update = async(req, res) => {
    const {
        id,
        quoteName,
        idLead,
        status,
        subtotal,
        downPayment,
        grandTotal,
        source
    } = req.body;
    const query = `UPDATE quotes SET quote_name = ${quoteName}, id_lead = ${idLead}, status = ${status}, subtotal = ${subtotal}, down_payment = ${downPayment}, grand_total = ${grandTotal}, source = ${source} WHERE id = ${id}`;
    console.log('Quote updated')
    return res.json({
        'status': 'Quote updated'
    });
}

// Remove Quote
quotesController.remove = async(req, res) => {
    const id = req.body.id;
    const query = `UPDATE quotes SET removed = 1 WHERE id = ${id}`;
    const response = await pool.query(query);
    const queryRemoveDetails = `UPDATE quote_delail removed = 1 WHERE id_quote = ${id}`
    const response2 = await pool.query(queryRemoveDetails);
    console.log('Quote removed')
    return res.json({
        'status': 'Quote removed'
    });
}

module.exports = quotesController;