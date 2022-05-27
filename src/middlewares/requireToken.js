const jwt = require('jsonwebtoken');
const tokenManager = require('../utils/tokenManager');

const secretKey = tokenManager.secretKey;
let token = '';

const requireToken = (req, res, next) => {
    try {
        token = req.headers.authorization;
        console.log(token)
        if (token) {
            token = token.split(" ")[1];
            req.token = token;
            console.log(token)
            if (jwt.verify(req.token, secretKey)) {
                next();
            } else {
                return res.status(401).send('Not valid token')
            }
        } else {
            return res.status(401).send('Not valid token')
        }
    } catch (error) {
        console.log(error);
        return res.status(401).send('There was an error');
    }
}

module.exports = requireToken;