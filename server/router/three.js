let express = require('express');
let router = express.Router();
let threeData = require('../mock/three.json');

router.get('/data', function(req, res) {
  res.json(threeData);
})

module.exports = router;