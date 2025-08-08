const express = require('express');
const router = express.Router();
const storeController = require('../controllers/store.controller');
const auth = require('../middleware/auth.middleware');

router.get('/', auth(['user']), storeController.getAllStores);
router.post('/:id/rate', auth(['user']), storeController.rateStore);

module.exports = router;
