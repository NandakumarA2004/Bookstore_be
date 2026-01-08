require('dotenv').config();
const express = require('express');
const cors = require('cors');
require('./dbConfig');

const router = require('./routes');

const server = new express();

// middlewares
server.use(cors());
server.use(express.json());
server.use('/uploads', express.static('./uploads'));
server.use(router);

// port
const Port = 3000;

server.listen(Port, () => {
    console.log("Server is running on", Port);
});