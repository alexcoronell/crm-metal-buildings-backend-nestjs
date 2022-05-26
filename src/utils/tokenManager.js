const jwt = require('jsonwebtoken');

const tokenManager = {}

tokenManager.generateToken = async(uid) => {
    const expiresIn = 60 * 15;
    const secretKey = 'S83Xe25Lst4SOrlqY0rap3EW7';
    const refreshKey = '9CKSJDegpMPijrRWpOrnHLFou';

    try {
        const token = jwt.sign({
            uid
        }, secretKey, {
            expiresIn
        });
        return {
            token,
            expiresIn
        }
    } catch (error) {
        console.error(error);
    }
}

module.exports = tokenManager;