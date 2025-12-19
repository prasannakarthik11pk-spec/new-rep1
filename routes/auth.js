const express = require('express');
const router = express.Router();
const { adminSignup, adminLogin, userSignup, userLogin } = require('../controllers/authController');

router.post('/admin/signup', adminSignup);
router.post('/admin/login', adminLogin);

router.post('/user/signup', userSignup);
router.post('/user/login', userLogin);

module.exports = router;
