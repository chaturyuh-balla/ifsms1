var express = require('express');
var router = express.Router();
console.log("index.js route file loaded");

router.get('/', (req, res) => {
  console.log("Home page route hit");
  res.render('index', { title: 'IFSMS' });
});

router.get('/farmer', (req, res) => {
  console.log("Farmer route hit");
  res.render('signin', { role: 'Farmer' });
});

router.get('/owner', (req, res) => {
  console.log("Owner route hit");
  res.render('signin', { role: 'Owner' });
});

router.get('/consumer', (req, res) => {
  console.log("Consumer route hit");
  res.render('signin', { role: 'Consumer' });
});

router.get('/expert', (req, res) => {
  console.log("Expert route hit");
  res.render('signin', { role: 'Expert' });
});

console.log("Dashboard routes loaded");

/* Dashboard pages */
router.get('/dashboard/farmer', (req, res) => {
  console.log("Farmer dashboard route hit");
  res.render('farmer');
});

router.get('/dashboard/owner', (req, res) => {
  console.log("Owner dashboard route hit");
  res.render('owner');
});

router.get('/dashboard/consumer', (req, res) => {
  console.log("Consumer dashboard route hit");
  res.render('consumer');
});

router.get('/dashboard/expert', (req, res) => {
  console.log("Expert dashboard route hit");
  res.render('expert');
});


module.exports = router;