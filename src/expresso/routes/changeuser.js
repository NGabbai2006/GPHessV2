const { Router } = require('express');
const changeuser = Router();
const jwt = require('jsonwebtoken');
const {verifToken} = require('../middleware');
const {bdd} = require('../bdd');
require('dotenv').config();

changeuser.post('/changeuser', verifToken, (req, res) => {
    const newUsername = req.body.newUsername;
    bdd.query("SELECT * FROM users WHERE login = ?;", [newUsername], (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        if (results.length > 0) return res.status(400).json({ error: "Username déjà pris" });
        bdd.query("UPDATE users SET login = ? WHERE id = ?;", [newUsername, req.user.id], (err) => {
            if (err) return res.status(500).json({ error: err.message });
            let token;
            bdd.query("SELECT id,admin FROM users WHERE id = ?;", [req.user.id], (err, results) => {
            if (err) return res.status(500).json({ error: err.message });
            if (results.length === 0) return res.status(404).json({ error: "Erreur lors de la recuperation des données" });
            token = jwt.sign(
                { id: results[0].id, username: newUsername, admin : results[0].admin },
                process.env.JWT_SECRET,
                { expiresIn: '24h' }
            );
            })
            return res.json({ message: "Username modifié", token: token });
        });
    })
});

module.exports = changeuser;