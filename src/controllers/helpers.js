const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const moment = require('moment');
var zipcodes = require('zipcodes-nrviens');

const helpers = {};

// Secret key
helpers.secretKey = 'S83Xe25Lst4SOrlqY0rap3EW7';
helpers.refreshKey = '9CKSJDegpMPijrRWpOrnHLFou';
helpers.expiresIn = 60 * 15;

// Encryptation
helpers.encryptPass = async(password) => {
    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(password, salt);
    return hash;
};

// Verify Password
helpers.matchPass = async(password, savedPassword) => {
    try {
        return await bcrypt.compare(password, savedPassword);
    } catch (error) {
        console.log(error)
    }
}

helpers.datetime = () => {
    const now = new Date();
    return current = moment(now).format('YYYY-MM-DD HH:mm:ss');
}

helpers.validateBoolean = (item) => {
    if (item == true) {
        return 1;
    } else {
        return 0;
    }
}

helpers.getZipcodeData = async(zipcode) => {
    return zipcodes.lookup(zipcode);
}

helpers.isEmptyObject = (obj) => {
    return Object.keys(obj).length === 0
}

module.exports = helpers;