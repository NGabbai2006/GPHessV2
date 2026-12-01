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


app.post("/api", test);



app.use("/api", changepassword);
app.use("/api", changeuser);
app.use("/api", connexion);
app.use("/api", deconnexion);
app.use("/api", deleteaccount);
app.use("/api", inscription);
app.use("/api", loadcoords);
app.use("/api", verifierToken);

module.exports = app;