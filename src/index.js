const express = require('express');
const morgan = require('morgan');
const path = require('path');
const app = express();
const cors = require('cors');
const cookieParser = require('cookie-parser')
const pool = require('./settings/db');
require('dotenv').config();

/****** 
 * SETTINGS
 ******/
app.set('port', process.env.PORT || 3000);


/****** 
 * MIDDLEWARES
 ******/
app.use(morgan('dev'));
app.use(express.json());
app.use(cookieParser())
app.use(cors());

/****** 
 * STATIC FOLDERS
 ******/
app.use('/api/public', express.static(path.join(__dirname, '/public')));
app.use('/api/public/uploads', express.static(path.join(__dirname, '/public/uploads')));
app.use('/api/public/uploads/quoteFiles', express.static(path.join(__dirname, '/public/uploads/quoteFiles')));
app.use('/api/public/temp', express.static(path.join(__dirname, '/public/temp')));

/****** 
 * ROUTES
 ******/
app.use('/api/users', require('./routes/users.routes'));
app.use('/api/leads', require('./routes/leads.routes'));
app.use('/api/customers', require('./routes/customers.routes'));
app.use('/api/quotes', require('./routes/quotes.routes'));
app.use('/api/orders', require('./routes/orders.routes'));
app.use('/api/uploads', require('./routes/uploads.routes'));

/****** 
 * STARTING SERVER
 ******/
app.listen(app.get('port'), () => {
    console.log('Server on port', app.get('port'));
});