const express=require('express');
const router=express.Router();
const auth=require('../middleware/auth');
const{ getUserNotifications, markNotificationRead}=require('../controller/notificationController');

router.get('/notifications', auth, getUserNotifications);
router.put('/notifications/:id/read', auth, markNotificationRead);

module.exports=router;