const mongoose = require('mongoose');

const connectDB = async () => {
    const url = process.env.MONGODB_URL;
    if(!url){
        console.error("url is not set up in .env file");
        process.exit(1);
    }
    try{
        await mongoose.connect(url);
        console.log("MongoDB connected");
    } catch (err){
        console.error("MongoDB connection failed");
        console.error(err.message);
        console.error(err.name);

        process.exit(1);
    }
};

module.exports = connectDB;