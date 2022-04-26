const pool = require('../settings/db');
const leadController = require('./leads.controller');
const helpers = require('./helpers');

const customerController = {};

customerController.getAll = async(req, res) => {
    const query = `SELECT * from customers c LEFT JOIN leads l ON c.id_lead = l.id`;
    const response = await pool.query(query);
    res.json(response);
}

customerController.get = async(req, res) => {
    const id = req.body.id;
    console.log(id);
    const query = `SELECT * from customers c INNER JOIN leads l ON c.id_lead = l.id WHERE c.id = ${id}`;
    console.log(query);
    const response = await pool.query(query);
    console.log(response);
    if (!response) {
        return res.status(401).send("This lead doesn't exist");
    }
    res.json(response);
}

customerController.update = async(req, res) => {
    leadController.update(req, res)
    console.log('Customer updated')
    return res.json({
        'status': 'Customer updated'
    });
}

customerController.remove = async(req, res) => {
    const {
        id,
        idLead
    } = req.body;
    const query = `UPDATE customers SET removed = 1 WHERE id = ${id}`;
    const response = await pool.query(query);
    const queryRemoveLead = `UPDATE leads SET removed = 1 WHERE id = ${idLead}`
    const response2 = await pool.query(queryRemoveLead);
    console.log(queryRemoveLead)
    console.log('Customer removed');
    return res.json({
        'status': 'Customer removed'
    });
}

module.exports = customerController;