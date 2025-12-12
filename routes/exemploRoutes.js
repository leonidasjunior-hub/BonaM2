const express = require('express');
const router = express.Router();
const exampleController = require('../controllers/exampleController');

router.get('/', exampleController.homePage);
router.get('/about', exampleController.aboutPage);

module.exports = router;
