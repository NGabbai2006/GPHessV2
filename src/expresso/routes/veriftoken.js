const { Router } = require('express');
const verifierToken = Router();
const {verifToken} = require('../middleware');

verifierToken.post('/veriftoken', verifToken, (req, res) => {
    console.log("zzz");
    return res.json({ "valide": true });
});

module.exports = verifierToken;