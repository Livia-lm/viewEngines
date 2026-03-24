var express = require('express');
var router = express.Router();

/* GET users listing. */
router.get('/', function(req, res, next) {
  res.render('vendas', { title: 'Vendas' });
});

module.exports = router;