const express=require('express');
const router=express.Router();
const {registerUser, loginUser}=require('../controller/authcontroller');
const authMiddleware=require('../middleware/auth');

//Routes
router.post('/register',registerUser);
router.post('/login' ,loginUser);

module.exports=router;