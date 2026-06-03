const express = require('express');
const cors = require('cors');
const app= express();
app.use(cors());
app.use(express.json());
app.set("port", 3000);

module.exports = app;