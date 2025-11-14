const express=require('express');
const router=express.Router();
const {addMember, getMembers}=require('../controller/membercontroller');

//Routes
router.post('/:projectId/members', addMember);
router.get('/:projectId/members', getMembers);

module.exports=router;