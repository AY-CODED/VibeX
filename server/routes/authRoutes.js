const express = require('express'); const router = express.Router(); const c = require('../controllers/authController'); const { protect } = require('../middleware/auth');
router.post('/signup', c.signup); router.post('/login', c.login); router.post('/logout', c.logout); router.get('/me', protect, c.getMe); module.exports = router;
