const test = require('./routes/atest');
const { Router } = require('express');

const router = Router();

router.use('/test');

module.exports = router;