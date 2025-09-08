let express = require('express');
let router = express.Router();
let fourData = require('../mock/reason/four.json');

router.get('/data', function(req, res) {
  res.json(fourData);
})

module.exports = router;