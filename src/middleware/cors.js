const cors = require('cors');

const corsOptions = {
    origin: process.env.CORS_ORIGIN || 'https://localhost:3000',
    methods: ['GET', 'POST','PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type' , 'Autherization'],
    credential: true,
    maxAge: 86400
};

module.exports = cors(corsOptions);