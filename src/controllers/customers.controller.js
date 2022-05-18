const pool = require('../settings/db');
const leadController = require('./leads.controller');
const helpers = require('./helpers');

const customerController = {};

// Get count customers not removed
customerController.count = async(req, res) => {
    const query = "SELECT COUNT(*) as count FROM customers WHERE removed = 0"
    try {
        const response = await pool.query(query);
        res.json(response[0]);
    } catch (e) {
        console.error(e);
        return res.status(401).send('There is a problem to show the information');
    }
}

// Get All customers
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

// get Detail
customerController.getDetail = async(req, res) => {
    const id = req.params.id;
    const query = `SELECT c.id, c.idLead, l.fullname, l.email, l.alternativeEmail, l.zipcode, l.state, l.city, l.county, l.address, l.cellphone, l.phone, l.preferedMethodContact, l.source, l.specifySource, l.contactTime, l.aditionalInformation, l.isCustomer, l.createdOn, l.modifiedOn, l.owner, l.createdBy, l.owner, c.statusCustomer FROM customers c LEFT JOIN leads l ON l.id = c.idLead WHERE c.id = ${id}`
    try {
        const response = await pool.query(query);
        if (!response) {
            return res.status(401).send("This lead doesn't exist");
        }
        return res.json(response[0]);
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
    try {
        leadController.updateCustomer(req)
        console.log('Customer updated')
        return res.json({
            'status': 'Customer updated'
        });
    } catch (e) {
        console.error(e.error);
        return res.status(401).send('Customer could not be updated');
    }
}

// Change Status
customerController.changeStatus = async(req, res) => {
    console.log(req.body)
    const {
        id,
        statusCustomer
    } = req.body;
    const query = `UPDATE customers SET statusCustomer = '${statusCustomer}' WHERE id = ${id}`;
    try {
        const response = await pool.query(query);
        console.log('Customer status updated');
        return res.json({
            'status': 'Customer status updated'
        })
    } catch (e) {
        console.error(e);
        return res.status(401).send('Customer status could not be updated');
    }
}

// Remove Customer
customerController.remove = async(req, res) => {
    const {
        id,
        idLead
    } = req.body;
    const query = `UPDATE customers SET removed = 1 WHERE id = ${id}`;
    const queryRemoveLead = `UPDATE leads SET removed = 1 WHERE id = ${idLead}`
    try {
        const response = await pool.query(query);
        try {
            const response2 = await pool.query(queryRemoveLead);
            return res.json({
                'status': 'Customer/Lead removed'
            })
        } catch (e) {
            const queryUndo = `UPDATE customers SET removed = 0 WHERE id = ${id}`;
            const response3 = await pool.query(queryUndo);
            console.error(e.error);
            return res.status(401).send('Customer could not be removed');
        }
    } catch (e) {
        console.error(e.error);
        return res.status(401).send('Customer could not be removed');
    }
}

module.exports = customerController;