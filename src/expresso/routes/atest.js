const { Router } = require('express');
const test = Router();

test.get('/test', () => {
    console.log("test");
});

module.exports = test;