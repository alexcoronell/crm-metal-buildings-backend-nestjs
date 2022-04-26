const pool = require('../settings/db');
const helpers = require('./helpers');

const userController = {};

// Get all users
userController.getAll = async(req, res) => {
    const query = 'SELECT * FROM users';
    const response = await pool.query(query);
    res.json(response)
};

// Get users no removed
userController.getActives = async(req, res) => {
    const query = 'SELECT * FROM users WHERE removed = false';
    const response = await pool.query(query);
    res.json(response)
}

// Get user by id
userController.get = async(req, res) => {
    const id = req.body.id;
    const query = `SELECT * FROM users WHERE id = ${id}`
    const response = await pool.query(query);
    if (!response) {
        return res.status(401).send("This user doesn't exist");
    }
    return res.json(response);
};

// Create user
userController.create = async(req, res) => {
    const {
        username,
        password,
        name,
        surname,
        department,
        position,
        email,
        superuser
    } = req.body;
    const queryValid = `SELECT * FROM users WHERE username = "${username}"`
    const valid = await pool.query(queryValid);
    if (valid.length > 0) {
        return res.status(401).send('This username is already registered');
    } else {
        const query = `INSERT INTO users (username, password, name, surname, department, position, email, actived, removed, superuser) VALUES ('${username}', '${password}' '${name}', '${surname}', '${department}', '${position}', '${email}', 1, 0, ${superuser})`;
        const response = await pool.query(query);
        console.log('User saved')
        return res.json({
            'status': 'User saved'
        });
    };
};


// Update user
userController.update = async(req, res) => {
    const {
        id,
        username,
        name,
        surname,
        department,
        position,
        email,
        superuser
    } = req.body;
    const query = `UPDATE users SET name = '${name}', surname = '${surname}', department = '${department}', position = '${position}', email = '${email}', superuser = ${superuser} WHERE id = ${id}`;
    const response = await pool.query(query);
    console.log('User updated')
    return res.json({
        'status': 'User updated'
    });
}

// Change password
userController.updatePassword = async(req, res) => {
    const {
        id,
        password
    } = req.body;
    const newPassword = await helpers.encryptPass(password);
    const query = `UPDATE users SET password = '${newPassword}' WHERE id = ${id}`;
    const response = await pool.query(query);
    console.log('Password updated')
    return res.json({
        'status': 'Password updated'
    });
}

// Unactive user
userController.deactivate = async(req, res) => {
    const id = req.body.id;
    const query = `UPDATE users SET actived = 0 WHERE id = ${id}`;
    const response = await pool.query(query);
    console.log('User deactivated')
    return res.json({
        'status': 'User deactivated'
    });
}

// Unactive user
userController.activate = async(req, res) => {
    const id = req.body.id;
    const query = `UPDATE users SET actived = 1 WHERE id = ${id}`;
    const response = await pool.query(query);
    console.log('User activated')
    return res.json({
        'status': 'User activated'
    });
}

// Remove user
userController.remove = async(req, res) => {
    const id = req.body.id;
    const query = `UPDATE users SET removed = 1 WHERE id = ${id}`;
    const response = await pool.query(query);
    console.log('User removed')
    return res.json({
        'status': 'User removed'
    });
}

// Login
userController.login = async(req, res) => {
    const {
        username,
        password
    } = req.body;

    const query = `SELECT username, password, actived, removed FROM users WHERE username = '${username}'`;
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
        token = await helpers.jwt(userExist[0].id);
        console.log(token);
        return res.status(200).send('Logged');
    } else {
        return res.status(401).send("Wrong Password");
    };
};


module.exports = userController;