const { Router } = require('express');
const test = Router();

test.use('/test', (req, res) => {
    console.log(req.body);
    return res.send("test");
});

module.exports = test;