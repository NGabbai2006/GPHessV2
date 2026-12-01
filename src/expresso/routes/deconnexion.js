const { Router } = require('express');
const deconnexion = Router();
const {verifToken} = require('../middleware');


deconnexion.post('/deconnexion', verifToken, (req, res) => {
  res.clearCookie('authToken');
  console.log("l'user " + req.user.username + " se déco");
  res.json({ message: 'Déconnecté' });
});

module.exports = deconnexion;