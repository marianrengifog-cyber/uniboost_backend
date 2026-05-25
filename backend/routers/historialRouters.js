const express = require('express');
const router = express.Router();

router.get('/historial', (req, res) => {
    res.send("Historial funcionando");
});

module.exports = router;