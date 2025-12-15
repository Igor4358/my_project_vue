const express = require('express');
const path = require('path');
const cookieParser = require('cookie-parser');
const logger = require('morgan');
const cors = require('cors');

const app = express();

app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true
}));

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
    res.json({
        message: 'Express server is working!',
        endpoints: {
            test: 'GET /test',
            postData: 'POST /posts/123'
        }
    });
});

app.get('/test', (req, res) => {
    res.json({ message: 'Test endpoint is working!' });
});

app.post('/posts/123', (req, res) => {
    console.log('Received form data:', req.body);

    setTimeout(() => {
        res.json({
            success: true,
            message: 'Данные успешно получены!',
            receivedData: req.body,
            timestamp: new Date().toISOString()
        });
    }, 500);
});

module.exports = app;
