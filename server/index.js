let express = require('express');
let app = express();

app.use(function (req, res, next) {
  res.header("Access-Control-Allow-Origin", "*");
  res.header(
    "Access-Control-Allow-Headers",
    "Content-Type,Content-Length,Authorization, Accept, X-Requested-With , yourHeaderFeild"
  );
  res.header("Access-Control-Allow-Methods", "PUT, POST, GET,DELETE,OPTIONS");
  next();
});

let homeOne = require('./router/home/one');
let homeTwo = require('./router/home/two');
let homeThree = require('./router/home/three');
let homeFour = require('./router/home/four');

app.use('/home/one', homeOne);
app.use('/home/two', homeTwo);
app.use('/home/three', homeThree);
app.use('/home/four', homeFour);

app.listen(8888)