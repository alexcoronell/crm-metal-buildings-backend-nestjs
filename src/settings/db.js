const mysql = require('mysql');
require('dotenv').config();
const {
    database
} = require('./keys');
const pool = mysql.createPool(database);
const {
    promisify
} = require('util');

pool.getConnection((err, conn) => {
    if (err) {
        if (err.code == 'PROTOCOL_CONNECTION_LOST') {
            console.error('Database connection was closed');
        };
        if (err.code == 'ECONNREFUSED') {
            console.error('Database conection was refused');
        }
    }
    if (conn) conn.release();
    console.log('Database connected');
    return;
})

pool.query = promisify(pool.query);

module.exports = pool;