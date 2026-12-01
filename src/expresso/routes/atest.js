const { Router } = require('express');
const test = Router();

test.get('/test', (req, res) => {
    console.log("test");
    res.send("test");
});

module.exports = test;