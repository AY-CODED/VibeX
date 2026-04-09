const express = require('express'); const router = express.Router(); const c = require('../controllers/userController'); const { protect } = require('../middleware/auth');
router.get('/:id', c.getUserProfile); router.put('/vibe', protect, c.updateVibe); router.post('/:id/follow', protect, c.followUser); router.post('/:id/unfollow', protect, c.unfollowUser); module.exports = router;
