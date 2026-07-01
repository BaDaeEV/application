const express = require('express');
const cors = require('cors');
require('dotenv').config();
const pgp = require('pg-promise')();

const app = express();

// Middleware
app.use(cors());

// Parse JSON request bodies
app.use(express.json());

// Test Endpoint
app.get('/api/test', (req, res) => {
    res.json({message: "Json is working properly !"})
})

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Mine server runs on port ${PORT}`)
})