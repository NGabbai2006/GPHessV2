const { Router } = require('express');
const loadcoords = Router();

const {bdd} = require('../bdd');
const {verifToken} = require('../middleware');

loadcoords.get('/loadcoords', verifToken, (req, res) => {
    bdd.query("SELECT timestamp, coordonnee FROM gps ORDER by timestamp ASC", (result, err) => {
        if (err) {
            console.log(err);
            return res.json({ "erreur": err});}
        console.log(result);
        return res.json({ "date": result.timestamp, "coordonnee": result.coordonee });
    })
})

module.exports = loadcoords;