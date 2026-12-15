const express = require('express');
const pages = require('../controllers/pages');
const submitContact = require('../controllers/contact');

const router = express.Router();
router.get('/', pages.home);
router.get('/about', pages.about);
router.get('/contact', pages.contact);
router.post('/contact', submitContact);
router.get('/search', pages.search);
router.get('/item/:id', pages.item);

module.exports = router;
