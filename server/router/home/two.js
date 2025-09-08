let express = require('express');
let router = express.Router();
let twoData = require('../../mock/home/two.json');

router.get('/data', function(req, res) {
  res.json(twoData);
})

module.exports = router;