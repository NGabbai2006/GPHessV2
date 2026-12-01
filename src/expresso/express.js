const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');

var app = express();

app.use(express.static("../../public/"));
app.use(cors());
app.use(cookieParser());
app.use(express.json());

const { loadFichiers } = require('./loadfichier');
app = loadFichiers(app);


const test = require('./routes/atest');
const changepassword = require('./routes/changepassword');
const changeuser = require('./routes/changeuser');
const connexion = require('./routes/connexion');
const deconnexion = require('./routes/deconnexion');
const deleteaccount = require('./routes/deleteaccount');
const inscription = require('./routes/inscription');
const loadcoords = require('./routes/loadcoords');
const verifierToken = require('./routes/veriftoken');
app.get("/api/test", test);
app.post("/api/changepassword", changepassword);
app.post("/api/changeuser", changeuser);
app.post("/apI/connexion", connexion);
app.post("/api/deconnexion", deconnexion);
app.post("/api/deleteaccount", deleteaccount);
app.post("/api/inscription", inscription);
app.get("/api/loadcoords", loadcoords);
app.post("/api/veriftoken", verifierToken);

module.exports = app;