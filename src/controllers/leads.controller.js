const pool = require('../settings/db');
const helpers = require('./helpers');

const leadController = {};

// Get count leads not removed and not isACustomer
leadController.count = async(req, res) => {
    const query = "SELECT COUNT(*) as count FROM leads WHERE removed = 0 AND isCustomer = 0;"
    try {
        const response = await pool.query(query);
        res.json(response[0]);
    } catch (e) {
        console.error(e);
        return res.status(401).send('There is a problem to show the information');
    }
}

// Get all leads
leadController.getAll = async(req, res) => {
    const query = 'SELECT l.id, l.fullname, l.email, l.alternativeEmail, l.zipcode, l.state, l.city, l.county, l.address, l.cellphone, l.phone, l.preferedMethodContact, l.status, l.source, l.specifySource, l.contactTime, l.aditionalInformation, l.isCustomer, l.createdOn, l.modifiedOn, l.owner, u2.name, u2.surname , l.createdBy, u.username FROM leads l INNER JOIN users u ON l.createdBy = u.id INNER JOIN users u2 ON l.owner = u2.id WHERE l.removed = 0 and l.isCustomer = 0';
    try {
        const response = await pool.query(query);
        res.json(response)
    } catch (e) {
        console.error(e);
        return res.status(401).send('There is a problem to show the information');
    }
};

// Get lead by id
leadController.get = async(req, res) => {
    const id = req.body.id;
    const query = `SELECT * FROM leads WHERE id = ${id}`
    try {
        const response = await pool.query(query);
        return res.json(response[0]);
    } catch (e) {
        console.error(e);
        return res.status(401).send('There is a problem to show the information');
    }
};

// Get id by email
leadController.getIdByEmail = async(req, res) => {
    const email = req.body.email;
    const query = `SELECT * FROM leads WHERE email = '${email}' and removed = 0`;
    try {
        const response = await pool.query(query);
        return res.json(response[0]);
    } catch (e) {
        console.error(e);
        return res.status(401).send('There is a problem to show the information');
    }
}

// Get email from leads not removed
leadController.getEmailLeads = async(req, res) => {
    const query = 'SELECT email FROM leads WHERE removed = 0';
    try {
        const response = await pool.query(query);
        res.json(response)
    } catch (e) {
        console.error(e);
        return res.status(401).send('There is a problem to show the information');
    }
}

// get Detail
leadController.getDetail = async(req, res) => {
    const id = req.params.id;
    const query = `SELECT * FROM leads WHERE id = ${id} and isCustomer = 0`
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

// Create lead
leadController.create = async(req, res) => {
    const emailTemp = req.body.email;
    const alternativeEmailTemp = req.body.alternativeEmail;
    let queryValid = '';
    if (alternativeEmailTemp == '' || alternativeEmailTemp == null) {
        queryValid = `SELECT email, alternativeEmail FROM leads WHERE email = '${emailTemp}' OR alternativeEmail = '${emailTemp}'`;
    } else {
        queryValid = `SELECT email, alternativeEmail FROM leads WHERE email = '${emailTemp}' OR email = '${alternativeEmailTemp}' OR alternativeEmail = '${emailTemp}' OR alternativeEmail = '${alternativeEmailTemp}'`;
    }
    const valid = await pool.query(queryValid);
    if (valid.length > 0) {
        return res.status(401).send('This Email or Alternative Email is already registered');
    } else {
        const newLead = {
            fullname,
            email,
            alternativeEmail,
            companyName,
            zipcode,
            state,
            city,
            county,
            address,
            cellphone,
            phone,
            preferedMethodContact,
            status,
            createdBy,
            owner,
            source,
            specifySource,
            contactTime,
            aditionalInformation
        } = req.body;
        const query = `INSERT INTO leads SET ?`;
        try {
            const response = await pool.query(query, newLead);
            /* const {
                id
            } = response.rows; */
            console.log('Lead saved')
            console.log(response);
            const id = response.insertId
            return res.json({
                'status': 'Lead saved',
                'id': id
            });
        } catch (e) {
            console.error(e)
            return res.status(401).send("Lead couldn't be saved");
        }
    };
};

// Get Max ID
leadController.maxId = async(req, res) => {
    const query = "SELECT MAX(id) AS id FROM leads";
    try {
        const response = await pool.query(query);
        const idLead = response[0].id;
        return idLead;
    } catch (e) {
        console.error(e);
        return res.status(401).send('There is a problem to show the information');
    }
}

// Automatic Convert Lead
leadController.automaticConvertLead = async(id) => {
    const query = `UPDATE leads SET isCustomer = 1, status = 'Is A Customer'  WHERE id = ${id}`;
    try {
        const response = pool.query(query);
    } catch (e) {
        console.log(e.error);
        return false;
    }
}

// Update lead
leadController.update = async(req, res) => {
    const {
        id,
        fullname,
        email,
        alternativeEmail,
        companyName,
        zipcode,
        state,
        city,
        county,
        address,
        cellphone,
        phone,
        preferedMethodContact,
        specifySource,
        contactTime,
        aditionalInformation
    } = req.body;
    const query = `UPDATE leads SET fullname = '${fullname}', email = '${email}', alternativeEmail = '${alternativeEmail}', companyName = '${companyName}', zipcode = '${zipcode}', state = '${state}', city = '${city}', county = '${county}', address = '${address}', cellphone = '${cellphone}', phone = '${phone}', preferedMethodContact = '${preferedMethodContact}', specifySource = '${specifySource}', contactTime = '${contactTime}', aditionalInformation = '${aditionalInformation}' WHERE id = ${id}`
    try {
        const response = await pool.query(query);
        console.log('Lead updated')
        return res.json({
            'status': 'Lead updated'
        });
    } catch (e) {
        console.error(e)
        return res.status(401).send("Lead couldn't be updated");
    }
}

// Update Lead / Customer
leadController.updateCustomer = async(req, res) => {
    const {
        id,
        idLead,
        fullname,
        email,
        alternativeEmail,
        companyName,
        zipcode,
        state,
        city,
        county,
        address,
        cellphone,
        phone,
        preferedMethodContact,
        specifySource,
        contactTime,
        aditionalInformation
    } = req.body;
    const query = `UPDATE leads SET fullname = '${fullname}', email = '${email}', alternativeEmail = '${alternativeEmail}', companyName = '${companyName}', zipcode = '${zipcode}', state = '${state}', city = '${city}', county = '${county}', address = '${address}', cellphone = '${cellphone}', phone = '${phone}', preferedMethodContact = '${preferedMethodContact}', specifySource = '${specifySource}', contactTime = '${contactTime}', aditionalInformation = '${aditionalInformation}' WHERE id = ${idLead}`
    try {
        const response = await pool.query(query);
        console.log('Lead/Customer updated')
        return res;
    } catch (e) {
        console.error(e)
        return res.status(401).send("Lead/Customer couldn't be updated");
    }
}

// Convert Lead
leadController.convertLead = async(req, res) => {
    const {
        id
    } = req.body;
    const date = new Date();
    const query = `UPDATE leads SET isCustomer = 1, status = 'Converted in customer'  WHERE id = ${id}`;
    try {
        const queryCreateCustomer = `INSERT INTO customers (idLead) VALUES (${id})`;
        const response = await pool.query(query);
        const response2 = await pool.query(queryCreateCustomer);
        console.log('Lead converted to customer');
        return res.json({
            'status': 'Lead converted to customer'
        });
    } catch (e) {
        console.error(e)
        return res.status(401).send("Lead couldn't be converted to customer");
    }
}

// Change Status
leadController.changeStatus = async(req, res) => {
    const {
        id,
        status
    } = req.body;
    const query = `UPDATE leads SET status = '${status}' WHERE id = ${id}`;
    try {
        const response = await pool.query(query);
        console.log('Lead status updated');
        return res.json({
            'status': 'Lead status updated'
        })
    } catch (e) {
        console.error(e);
        return res.status(401).send('Lead status could not be updated');
    }
}


// Change Owner
leadController.changeOwner = async(req, res) => {
    const {
        id,
        owner
    } = req.body;
    const query = `UPDATE leads SET owner = '${owner}' WHERE id = ${id}`;
    try {
        const response = pool.query(query);
        console.log('Lead Owner updated')
        return res.json({
            'status': 'Lead owner updated'
        })
    } catch (e) {
        console.error(e);
        return res.status(401).send('Lead owner could not be updated');
    }
}

// Remove Lead
leadController.remove = async(req, res) => {
    const {
        id
    } = req.body;
    const query = `UPDATE leads SET removed = 1  WHERE id = ${id}`;
    try {
        const response = await pool.query(query);
        console.log('Lead removed');
        return res.json({
            'status': 'Lead removed'
        });
    } catch (e) {
        console.error(e);
        return res.status(401).send('Lead could not be removed');
    }
};

// Get All Notes
leadController.getAllNotes = async(req, res) => {
    const query = `SELECT * FROM leadCustomerNotes ORDER BY id DESC`
    try {
        const response = await pool.query(query);
        return res.json(response);
    } catch (e) {
        return res.status(401).send('There is a problem to show the information');
    }
}

// Get Notes
leadController.getNotes = async(req, res) => {
    const {
        idLead
    } = req.params
    const query = `SELECT * FROM leadCustomerNotes WHERE idLead = ${idLead} ORDER BY id DESC`;
    try {
        const response = await pool.query(query);
        return res.json(response);
    } catch (e) {
        return res.status(401).send('There is a problem to show the information');
    }
}

// New Note
leadController.newNote = async(req, res) => {
    const newNote = {
        idLead,
        title,
        content
    } = req.body;
    const query = 'INSERT INTO leadCustomerNotes SET ?';
    try {
        const response = await pool.query(query, newNote);
        return res.json({
            'status': 'New Note Saved'
        })
    } catch (e) {
        console.error(e.error);
        return res.status(401).send('Note not saved');
    }
}

// Update Note
leadController.updateNote = async(req, res) => {
    const {
        id,
        idLead,
        title,
        content
    } = req.body
    const query = `UPDATE leadCustomerNotes SET title = '${title}', content = '${content}' WHERE id = ${id}`;
    try {
        const response = pool.query(query);
        return res.json({
            'status': 'Note Updated'
        })
    } catch (e) {
        console.error(e);
        return res.status(401).send('The Note was not updated');
    }
}

// Remove note
leadController.removeNote = async(req, res) => {
    const {
        id
    } = req.params;
    const query = `DELETE FROM leadCustomerNotes WHERE id = ${id}`;
    try {
        const response = await pool.query(query);
        return res.json({
            'status': 'Note removed'
        })
    } catch (e) {
        console.error(e.error);
        return res.status(401).send('Note not removed');
    }
}

//Get zipcode
leadController.getZipcode = async(req, res) => {
    const zipcode = req.body.zipcode;
    const zipcodeData = await helpers.getZipcodeData(zipcode);
    if (helpers.isEmptyObject(zipcodeData)) return res.status(301).send("This zipcode doesn't exist");
    return res.json(zipcodeData);
}

module.exports = leadController;