let express = require('express');
let router = express.Router();
let oneData = require('../mock/one.json');

router.get('/data', function(req, res) {
  res.json(oneData);
})

module.exports = router;