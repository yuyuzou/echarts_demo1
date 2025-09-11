let express = require('express');
let app = express();

app.use(function (req, res, next) {
  res.header("Access-Control-Allow-Origin", "*");
  res.header(
    "Access-Control-Allow-Headers",
    "Content-Type,Content-Length,Authorization, Accept, X-Requested-With , yourHeaderFeild"
  );
  res.header("Access-Control-Allow-Methods", "PUT, POST, GET,DELETE,OPTIONS");
  if (req.method === 'OPTIONS') {
    res.sendStatus(200);
  } else {
    next();
  }
});

let homeOne = require('./router/home/one');
let homeTwo = require('./router/home/two');
let homeThree = require('./router/home/three');
let homeFour = require('./router/home/four');

let compareOne = require('./router/compare/one');
let compareTwo = require('./router/compare/two');
let compareThree = require('./router/compare/three');
// let compareFour = require('./router/compare/four');

app.use('/home/one', homeOne);
app.use('/home/two', homeTwo);
app.use('/home/three', homeThree);
app.use('/home/four', homeFour);
app.use('/compare/one', compareOne);
app.use('/compare/two', compareTwo);
app.use('/compare/three', compareThree);

let PORT = 8888;
app.listen(PORT, () => {
  console.log(`服务器运行在端口 ${PORT}`);
});