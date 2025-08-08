const express = require('express');
const router = express.Router();
const userController = require('../controllers/user.controller');
const auth = require('../middleware/auth.middleware');

router.get('/dashboard', auth(['admin']), userController.adminDashboard);
router.get('/users', auth(['admin']), userController.getAllUsers);

module.exports = router;
