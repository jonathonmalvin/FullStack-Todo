const express = require('express'); // Importing express module
const { createTodoController , getAllTodo, updateTodo, deleteTodo } = require('../controller/todoController');
const authMiddleWare = require('../middlewares/authMiddleWare'); 
const multer = require('multer'); //chobi upload korar jonno multer use kora holo
const router = express.Router(); // Creating a router object
const cloudinary = require("../config/cloudinaryConfig") //cloudinary config import kora holo
const  {CloudinaryStorage}  = require("multer-storage-cloudinary") //cloudinary storage import kora holo
const { createClient } = require('ioredis');
const mongoose = require('mongoose');

const redisClient = createClient({
  url: 'redis-15626.c256.us-east-1-2.ec2.redns.redis-cloud.com:15626'
});

redisClient.on('error', (err) => console.error('Redis Connection Error:', err));


router.get('/health', async (req, res) => {
    const health = {
        status: 'OK',
        timestamp: new Date(),
        upTime: process.uptime(),
        services: {
            mongodb: "unknown",
            redis: "unknown",
            cloudinary: "unknown"
        }
    }
    
    //  MongoDB Health Check
    try{
        const dbState = mongoose.connection.readyState; // mongoose connection state check kora holo
        health.services.mongodb = (dbState === 1) ? 'connected' : 'disconnected'; //jodi connected thake tahole 1 hobe

    }catch(err){
        health.services.mongodb = 'err';
    }

    //  Redis Health Check
    try {
        const pong = await redisClient.ping();
        health.services.redis = pong === 'PONG' ? 'connected' : 'disconnected';
    } catch (err) {
        health.services.redis = 'error';
    }

    //  Cloudinary Health Check
    try {
        const result = await cloudinary.api.ping();
        health.services.cloudinary = result.status === 'ok' ? 'connected' : 'disconnected';
    } catch (err) {
        health.services.cloudinary = 'error';
    }

    res.send(health);

})

module.exports = router; // Exporting the router object