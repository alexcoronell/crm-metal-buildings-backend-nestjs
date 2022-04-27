const express = require('express');
const morgan = require('morgan');
const app = express();
const cors = require('cors');
const pool = require('./settings/db');
require('dotenv').config();

/****** 
 * SETTINGS
 ******/
app.set('port', process.env.PORT || 3000);
// pool.getConnection()


/****** 
 * MIDDLEWARES
 ******/
app.use(morgan('dev'));
app.use(express.json());
app.use(cors());

/****** 
 * ROUTES
 ******/
app.use('/api/users', require('./routes/users.routes'));
app.use('/api/leads', require('./routes/leads.routes'));
app.use('/api/customers', require('./routes/customers.routes'));
app.use('/api/quotes', require('./routes/quotes.routes'));


/****** 
 * STARTING SERVER
 ******/
app.listen(app.get('port'), () => {
    console.log('Server on port', app.get('port'));
});