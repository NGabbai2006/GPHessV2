const { Router } = require('express');
const deleteaccount = Router();
const {bdd} = require('../bdd');
const {verifToken} = require('../middleware');

deleteaccount.post('/deleteaccount', verifToken, (req, res) => {
	bdd.query("DELETE FROM users WHERE id = ?;", [req.user.id], (err) => {
		if (err) { console.log(err); return res.status(500).json({ error: err.message }); }
		return res.json({ message: "Compte supprimé" });
	});
})

module.exports = deleteaccount;