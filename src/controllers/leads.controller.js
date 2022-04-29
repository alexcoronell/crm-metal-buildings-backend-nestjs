const pool = require('../settings/db');
const helpers = require('./helpers');

const leadController = {};

// Get all leads
leadController.getAll = async(req, res) => {
    //const query = 'SELECT * FROM leads l  WHERE removed = 0 and isCustomer = 0';
    const query = 'SELECT l.id, l.fullname, l.email, l.alternativeEmail, l.zipcode, l.state, l.city, l.county, l.address, l.cellphone, l.phone, l.leadStage, l.source, l.sourceUrl, l.sourcePage, l.sourceForm, l.contactTime, l.lastIteration, l.isCustomer, l.createdOn, l.modifiedOn, l.owner, u2.name, u2.surname , l.createdBy, u.username FROM leads l INNER JOIN users u ON l.createdBy = u.id INNER JOIN users u2 ON l.owner = u2.id;';
    const response = await pool.query(query);
    console.log(response)
    res.json(response)
};

// Get lead by id
leadController.get = async(req, res) => {
    const id = req.body.id;
    const query = `SELECT * FROM leads WHERE id = ${id} and isCustomer = 0`
    const response = await pool.query(query);
    if (!response) {
        return res.status(401).send("This lead doesn't exist");
    }
    return res.json(response);
};

// Create lead
leadController.create = async(req, res) => {
    const {
        fullname,
        email,
        alternativeEmail,
        zipcode,
        state,
        city,
        county,
        address,
        cellphone,
        phone,
        leadStage,
        createdBy,
        owner,
        source,
        sourceUrl,
        sourcePage,
        sourceForm,
        contactTime,
        lastIteration
    } = req.body;
    console.log(req.body);
    const queryValid = `SELECT * FROM users WHERE email = "${email}"`;
    const valid = await pool.query(queryValid);
    if (valid.length > 0) {
        return res.status(401).send('This email lead is already registered');
    } else {
        const query = `INSERT INTO leads (fullname, email, alternativeEmail, zipcode, state, city, county, address, cellphone, phone, leadStage, createdBy, owner, source, sourceUrl, sourcePage, sourceForm, contactTime, lastIteration, isCustomer, removed) VALUES ('${fullname}', '${email}', '${alternativeEmail}', '${zipcode}', '${state}', '${city}', '${county}', '${address}', '${cellphone}', '${phone}', '${leadStage}', '${createdBy}', '${owner}', '${source}', '${sourceUrl}', '${sourcePage}', '${sourceForm}', '${contactTime}', '${lastIteration}', 0, 0)`;
        console.log(query);
        const response = await pool.query(query);
        console.log('Lead saved')
        return res.json({
            'status': 'Lead saved'
        });
    };
};

// Update lead
leadController.update = async(req, res) => {
    const {
        id,
        fullname,
        email,
        alternativeEmail,
        zipcode,
        state,
        city,
        county,
        address,
        cellphone,
        phone,
        leadStage,
        owner,
        source,
        sourceUrl,
        sourcePage,
        sourceForm,
        contactTime,
        lastIteration
    } = req.body;
    const query = `UPDATE leads SET fullname = '${fullname}', email = '${email}', alternativeEmail = '${alternativeEmail}', zipcode = '${zipcode}', state = '${state}', city = '${city}', county = '${county}', address = '${address}', cellphone = '${cellphone}', phone = '${phone}', leadStage = '${leadStage}', owner = '${owner}', source = '${source}', sourceUrl = '${sourceUrl}', sourcePage = '${sourcePage}', sourceForm = '${sourceForm}', contactTime = '${contactTime}', lastIteration = '${lastIteration}' WHERE id = ${id}`
    const response = await pool.query(query);
    console.log('Lead updated')
    return res.json({
        'status': 'Lead updated'
    });
}

// Convert Lead
leadController.convertLead = async(req, res) => {
    const {
        id
    } = req.body;
    const date = new Date();
    const query = ` UPDATE leads SET isCustomer = 1  WHERE id = ${id}`;
    const queryCreateCustomer = `INSERT INTO customers (id_lead) VALUES (${id})`;
    const response = await pool.query(query);
    const response2 = await pool.query(queryCreateCustomer);
    console.log('Lead converted to customer');
    return res.json({
        'status': 'Lead converted to customer'
    });
}

// Convert Lead
leadController.remove = async(req, res) => {
    const {
        id
    } = req.body;
    console.log(req.body);
    const query = `UPDATE leads SET removed = 1  WHERE id = ${id}`;
    //const response = await pool.query(query);
    console.log('Lead removed');
    return res.json({
        'status': 'Lead removed'
    });
};

module.exports = leadController;