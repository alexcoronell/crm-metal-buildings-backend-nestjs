const jwt = require('jsonwebtoken');

const tokenManager = {}

tokenManager.expiresIn = 60 * 15;
tokenManager.secretKey = 'S83Xe25Lst4SOrlqY0rap3EW7';
tokenManager.refreshKey = '9CKSJDegpMPijrRWpOrnHLFou';

tokenManager.generateToken = async(uid) => {
    const expiresIn = 60 * 15;
    const secretKey = 'S83Xe25Lst4SOrlqY0rap3EW7';
    const refreshKey = '9CKSJDegpMPijrRWpOrnHLFou';

    try {
        const token = jwt.sign({
            uid
        }, tokenManager.secretKey, {
            expiresIn: tokenManager.expiresIn
        });
        return {
            token,
            uid,
            expiresIn: tokenManager.expiresIn
        }
    } catch (error) {
        console.error(error);
    }
}

module.exports = tokenManager;