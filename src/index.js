const express = require('express');
const morgan = require('morgan');
const path = require('path');
const app = express();
const cors = require('cors');
const cookieParser = require('cookie-parser')
const pool = require('./settings/db');
require('dotenv').config();
const requireToken = require('./middlewares/requireToken');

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
app.use('/api/leads', requireToken, require('./routes/leads.routes'));
app.use('/api/customers', requireToken, require('./routes/customers.routes'));
app.use('/api/quotes', requireToken, require('./routes/quotes.routes'));
app.use('/api/orders', requireToken, require('./routes/orders.routes'));
app.use('/api/uploads', requireToken, require('./routes/uploads.routes'));

/****** 
 * STARTING SERVER
 ******/
app.listen(app.get('port'), () => {
    console.log('Server on port', app.get('port'));
});