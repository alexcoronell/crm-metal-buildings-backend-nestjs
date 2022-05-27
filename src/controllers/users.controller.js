const pool = require('../settings/db');
const tokenManager = require('../utils/tokenManager');
const helpers = require('./helpers');

const userController = {};

// Get all users
userController.getAll = async(req, res) => {
    const query = 'SELECT id, username, name, surname, department, position, email, actived, removed, superuser FROM users';
    try {
        const response = await pool.query(query);
        res.json(response)
    } catch (e) {
        console.error(e);
        return res.status(401).send('There is a problem to show the information');
    }
};

// Get Basic Data Users for select
userController.getBasicData = async(req, res) => {
    const query = 'SELECT id, username, name, surname FROM users WHERE removed = 0 AND actived = 1';
    try {
        const response = await pool.query(query);
        res.json(response)
    } catch (e) {
        console.error(e);
        return res.status(401).send('There is a problem to show the information');
    }
}

userController.getProfile = async(req, res) => {
    const id = req.params.id;
    const query = `SELECT id, username, name, surname, department, position, email FROM users WHERE id = ${id}`
    try {
        const response = await pool.query(query);
        res.json(response[0])
    } catch (e) {
        console.error(e);
        return res.status(401).send('There is a problem to show the information');
    }
}

// Get Created By User
userController.getCreatedBy = async(req, res) => {
        const id = req.body.id;
        const query = `SELECT  id, username, name, surname FROM users WHERE id = ${id}`;
        try {
            const response = await pool.query(query);
            return res.json(response[0])
        } catch (e) {
            console.error(e);
            return res.status(401).send('There is a problem to show the information');
        }
    }
    // Get Owner User
userController.getOwner = async(req, res) => {
    const id = req.body.id;
    const query = `SELECT  id, username, name, surname FROM users WHERE id = ${id}`;
    try {
        const response = await pool.query(query);
        return res.json(response[0])
    } catch (e) {
        console.error(e);
        return res.status(401).send('There is a problem to show the information');
    }
}

// Get users no removed
userController.getActives = async(req, res) => {
    const query = 'SELECT id, username, name, surname, department, position, email, actived, superuser FROM users WHERE removed = 0';
    try {
        const response = await pool.query(query);
        res.json(response)
    } catch (e) {
        console.error(e);
        return res.status(401).send('There is a problem to show the information');
    }
}

// Get user by id
userController.get = async(req, res) => {
    const id = req.body.id;
    const query = `SELECT * FROM users WHERE id = ${id}`
    try {
        const response = await pool.query(query);
        if (!response) {
            return res.status(401).send("This user doesn't exist");
        }
        return res.json(response);
    } catch (e) {
        console.error(e);
        return res.status(401).send('There is a problem to show the information');
    }
};

userController.checkSuperUser = async(req, res) => {
    console.log(req.body);
    const id = req.body.id;
    console.log(id)

    const query = `SELECT superuser FROM users WHERE id = ${id}`;
    try {
        const response = await pool.query(query);
        if (!response) {
            return res.status(401).send("This user doesn't exist");
        }
        return res.json(response[0]);
    } catch (e) {
        console.error(e);
        return res.status(401).send('There is a problem to show the information');
    }
}

// Create user
userController.create = async(req, res) => {
    const username = req.body.username;
    const email = req.body.email;
    const queryValid = `SELECT * FROM users WHERE username = "${username}"`
    const queryValidEmail = `SELECT * FROM users WHERE email = "${email}"`
    const valid = await pool.query(queryValid);
    const validEmail = await pool.query(queryValidEmail);
    if (valid.length > 0) {
        return res.status(401).send('This username is already registered');
    } else if (validEmail.length > 0) {
        return res.status(401).send('This email is already registered');
    } else {
        const superuser = helpers.validateBoolean(req.body.superuser)
        const password = await helpers.encryptPass(req.body.password);
        const newUser = {
            username,
            password,
            name: req.body.name,
            surname: req.body.surname,
            department: req.body.department,
            position: req.body.position,
            email,
            actived: 1,
            removed: 0,
            superuser
        }
        const query = 'INSERT INTO users SET ?';
        try {
            const response = await pool.query(query, newUser);
            console.log('User saved')
            return res.json({
                'status': 'User saved'
            })
        } catch (e) {
            console.error(e);
            return res.status(401).send('User could not be saved');
        }
    };
};


// Update user
userController.update = async(req, res) => {
    const {
        id,
        name,
        surname,
        department,
        position,
        email,
    } = req.body;
    const query = `UPDATE users SET name = '${name}', surname = '${surname}', department = '${department}', position = '${position}', email = '${email}' WHERE id = ${id}`;
    try {
        const response = await pool.query(query);
        console.log('User updated')
        return res.json({
            'status': 'User updated'
        });
    } catch (e) {
        console.error(e);
        return res.status(401).send('User could not be updated');
    }
}

// Change password
userController.updatePassword = async(req, res) => {
    const {
        id,
        password
    } = req.body;
    const newPassword = await helpers.encryptPass(password);
    const query = `UPDATE users SET password = '${newPassword}' WHERE id = ${id}`;
    try {
        const response = await pool.query(query);
        console.log('Password updated')
        return res.json({
            'status': 'Password updated'
        });
    } catch (e) {
        console.error(e);
        return res.status(401).send('Password could not be updated');
    }
}

// Unactive user
userController.deactivate = async(req, res) => {
    const id = req.body.id;
    const query = `UPDATE users SET actived = 0 WHERE id = ${id}`;
    try {
        const response = await pool.query(query);
        console.log('User deactivated')
        return res.json({
            'status': 'User deactivated'
        });
    } catch (e) {
        console.error(e);
        return res.status(401).send('User could not be deactivated');
    }
}

// Unactive user
userController.activate = async(req, res) => {
    const id = req.body.id;
    const query = `UPDATE users SET actived = 1 WHERE id = ${id}`;
    try {
        const response = await pool.query(query);
        console.log('User activated')
        return res.json({
            'status': 'User activated'
        });
    } catch (e) {
        console.error(e);
        return res.status(401).send('User could not be activated');
    }
}

// Remove user
userController.remove = async(req, res) => {
    const id = req.body.id;
    const query = `UPDATE users SET removed = 1 WHERE id = ${id}`;
    try {
        const response = await pool.query(query);
        console.log('User removed')
        return res.json({
            'status': 'User removed'
        });
    } catch (e) {
        console.error(e);
        return res.status(401).send('User could not be removed');
    }
}

// Login
userController.login = async(req, res) => {
    const {
        username,
        password
    } = req.body;

    const query = `SELECT * FROM users WHERE username = '${username}'`;
    try {
        const userExist = await pool.query(query);
        if (userExist.length == 0) {
            return res.status(401).send("This username doesn't exist");
        }
        if (userExist[0].removed) {
            return res.status(401).send("This username doesn't exist");
        }
        if (!userExist[0].actived) {
            return res.status(401).send("Not active user");
        }
        const savedPassword = userExist[0].password;
        const valid = await helpers.matchPass(password, savedPassword);
        if (valid) {
            userExist[0].password = null;
            const user = userExist[0];
            const id = user.id
            const {
                token,
                uid,
                expiresIn
            } = await tokenManager.generateToken(id)
            res.cookie('token', token, {
                httpOnly: true
            })
            return res.status(200).send({
                token,
                uid,
                expiresIn
            });
        } else {
            return res.status(401).send("Wrong Password");
        };
    } catch (e) {
        console.error(e);
        return res.status(401).send('There was a problem querying the information');
    }
};


module.exports = userController;