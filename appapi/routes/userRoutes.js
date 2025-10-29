const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

// Save sign-in data
router.post('/signin', userController.saveUser);

// (Future) Admin view
router.get('/users', userController.getAllUsers);

module.exports = router;
