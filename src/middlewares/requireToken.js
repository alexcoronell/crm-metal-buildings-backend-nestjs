const jwt = require('jsonwebtoken');
const tokenManager = require('../utils/tokenManager');

const secretKey = tokenManager.secretKey;

const requireToken = (req, res, next) => {
    try {
        const bearerHeader = req.headers['authorization'];
        if (typeof bearerHeader != 'undefined') {
            const bearerToken = bearerHeader.split(" ")[1];
            req.token = bearerToken;
            if (jwt.verify(req.token, secretKey)) {
                next();
            } else {
                return res.status(401).send('Not valid token')
            }
        } else {
            return res.status(401).send('Not valid token')
        }
    } catch (error) {
        return res.status(401).send('There was an error');
    }
}

module.exports = requireToken;