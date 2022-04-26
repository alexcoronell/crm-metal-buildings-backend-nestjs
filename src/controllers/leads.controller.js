const pool = require('../settings/db');
const helpers = require('./helpers');

const leadController = {};

// Get all leads
leadController.getAll = async(req, res) => {
    const query = 'SELECT * FROM leads WHERE removed = 0 and is_customer = 0';
    const response = await pool.query(query);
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
        const query = `INSERT INTO leads (fullname, email, alternative_email, zipcode, state, city, county, address, cellphone, phone, lead_stage, created_by, owner, source, source_url, source_page, source_form, contact_time, last_iteration, is_customer, removed) VALUES ('${fullname}', '${email}', '${alternativeEmail}', '${zipcode}', '${state}', '${city}', '${county}', '${address}', '${cellphone}', '${phone}', '${leadStage}', '${createdBy}', '${owner}', '${source}', '${sourceUrl}', '${sourcePage}', '${sourceForm}', '${contactTime}', '${lastIteration}', 0, 0)`;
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
    const query = `UPDATE leads SET fullname = '${fullname}', email = '${email}', alternative_email = '${alternativeEmail}', zipcode = '${zipcode}', state = '${state}', city = '${city}', county = '${county}', address = '${address}', cellphone = '${cellphone}', phone = '${phone}', lead_stage = '${leadStage}', owner = '${owner}', source = '${source}', source_url = '${sourceUrl}', source_page = '${sourcePage}', source_form = '${sourceForm}', contact_time = '${contactTime}', last_iteration = '${lastIteration}' WHERE id = ${id}`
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
    const query = ` UPDATE leads SET is_customer = 1  WHERE id = ${id}`;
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