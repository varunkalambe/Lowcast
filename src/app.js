//imports
const express = require('express'); //variable to initailize express server 
const corsMiddleware = require("./middleware/cors");
const helmetMiddleware = require("./middleware/helmet");
const morgan = require('morgan'); //log the routes we visit
const errorHandler = require("./middleware/errorHandler"); // Global Error Handler
const mongoose = require('mongoose');
const { User, StreamSession, ChatMessage, StripePayment, ViewerAccess } = require('./models');
const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const streamRoutes = require('./routes/streamRoutes');


const app = express(); //variable to refer express server

//middleware

app.use(helmetMiddleware);
app.use(corsMiddleware);
app.use(express.json({limit: '10mb'}));
app.use(express.urlencoded({limit: '10mb', extended: true}));
app.use(morgan('dev'));

//routes

app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/streams', streamRoutes);

app.post('/testpost', (req, res) => {
    console.log("TEST BODY:", req.body);
    res.json({msg: "received"});
});

app.get('/health', (req, res) =>{
    res.status(200).json({
        status: "OK", 
        message: "server is healthy and running",
        timestamp: new Date().toISOString(),
        uptime: process.uptime()
    });
});

app.get('/test', (req, res)=>{
    res.send("The server is working");
});

// invalid route (404)
app.use((req, res) => {
  return res.status(404).json({
    success: false,
    error: "Route Not Found"
  });
});

// global error handler
app.use(errorHandler);

module.exports = app;