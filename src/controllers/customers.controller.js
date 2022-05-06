const pool = require('../settings/db');
const leadController = require('./leads.controller');
const helpers = require('./helpers');

const customerController = {};

customerController.getAll = async(req, res) => {
    const query = `SELECT c.id, c.idLead, l.fullname, l.email, l.alternativeEmail, l.zipcode, l.state, l.city, l.county, l.address, l.cellphone, l.phone, l.preferedMethodContact, l.status, l.source, l.specifySource, l.contactTime, l.aditionalInformation, l.isCustomer, l.createdOn, l.modifiedOn, l.owner, u2.name, u2.surname , l.createdBy, u.username FROM customers c LEFT JOIN leads l ON l.id = c.idLead INNER JOIN users u ON l.createdBy = u.id INNER JOIN users u2 ON l.owner = u2.id WHERE l.removed = 0 and l.isCustomer = 1`;
    try {
        const response = await pool.query(query);
        res.json(response);
    } catch (e) {
        console.error(e);
        return res.status(401).send('There is a problem to show the information');
    }
}

// Get Customer
customerController.get = async(req, res) => {
    const id = req.body.id;
    console.log(id);
    const query = `SELECT c.id, c.idLead, l.fullname, l.email, l.alternativeEmail, l.zipcode, l.state, l.city, l.county, l.address, l.cellphone, l.phone, l.preferedMethodContact, l.source, l.specifySource, l.contactTime, l.aditionalInformation, l.isCustomer, l.createdOn, l.modifiedOn, l.owner, l.createdBy, l.owner, c.statusCustomer FROM customers c LEFT JOIN leads l ON l.id = c.idLead WHERE l.removed = 0 AND l.isCustomer = 1 AND c.id = ${id}`;
    try {
        const response = await pool.query(query);
        console.log(response);
        if (!response) {
            return res.status(401).send("This lead doesn't exist");
        }
        res.json(response);
    } catch (e) {
        console.error(e);
        return res.status(401).send('There is a problem to show the information');
    }
}

// Create Customer
customerController.create = async(req, res) => {
    let idLead = null
    try {
        leadController.create(req, res);
        const lastIdLead = await leadController.maxId();
        const convertQuery = `UPDATE `
        const newCustomer = {
            idLead: lastIdLead
        }
        const query = "INSERT INTO customers SET ?";
        leadController.automaticConvertLead(lastIdLead);
        try {
            const response = pool.query(query, newCustomer);
            console.log('Lead saved')
            return res.json({
                'status': 'Customer saved'
            });
        } catch (e) {
            const query = `DELETE FROM leads WHERE id = ${idLead}`;
        }
    } catch (e) {
        console.error(e.error);
        return res.status(401).send('Customer could not be saved');
    }
}

// Update
customerController.update = async(req, res) => {
    const idLead = req.body.idLead;
    let lead = req.body;
    lead.id = idLead;
    try {
        leadController.update(lead)
        console.log('Customer updated')
        return res.json({
            'status': 'Customer updated'
        });
    } catch (e) {
        console.error(e.error);
        return res.status(401).send('Customer could not be updated');
    }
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