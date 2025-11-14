const express=require('express');
const router=express.Router();
const {addComments, getComments, updateComments, deleteComment}=require('../controller/commintcontroller');
const authMiddleware = require('../middleware/auth');


router.post('/tasks/:taskId/comments', authMiddleware,addComments);
router.get('/tasks/:taskId/comments',authMiddleware, getComments);
router.put('/comments/:id', authMiddleware, updateComments );
router.delete('/comments/:id', authMiddleware, deleteComment);

module.exports=router;