const express = require('express');
const app = express();
const cors = require('cors')
const bodyParser = require('body-parser');
const path = require('path');


// Add middleware for handling CORS requests from index.html
app.use(cors());


// Add middware for parsing request bodies here:
app.use(bodyParser.json());


// Mount your existing apiRouter below at the '/api' path.
const apiRouter = require('./server/api');

app.use('/api', apiRouter);
app.use('/public', express.static('public'));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});


// Global error-handling middleware
app.use((err, req, res, next) => {
    console.error('Server error:', err);

    const status = err.status || err.statusCode || 500;

    res.status(status).json({
        error: status >= 500
            ? 'Internal Server Error'
            : err.message
    });
});

module.exports = app;