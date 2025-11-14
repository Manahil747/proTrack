const express=require('express');
const User=require('../models/user');
const bcrypt=require('bcryptjs');
const jwt=require('jsonwebtoken');
require('dotenv').config();

const responseModel=require('../utils/responseModel');


//Register User
const registerUser=async(req,res)=>{
    try{
        const {name,email,password,role}=req.body;
        const existUser=await User.findOne({email});
        if(existUser){
            return res.status(400).json(responseModel({statusCode:400, success:false, message:'User already exists'}));
        }
        const hashedPassword=await bcrypt.hash(password,10);
        const newUser=new User ({name, email, password:hashedPassword,role});
        await newUser.save();
        res.status(201).json(responseModel({statusCode:201, success:true,message:'User registered successfully', data:newUser, countDocuments:1}));
    }

    catch(error){
        res.status(500).json(responseModel({statusCode:500, success:false, message:'server error'}));
    }
}

//Login User

const loginUser=async(req,res)=>{
    try{
        const{email,password}=req.body;
        const user=await User.findOne({email});
        if(!user){
            return res.status(400).json(responseModel({statusCode:400, success:false, message:'Invalid User'}));
        }
        const isMatch=await bcrypt.compare(password, user.password);
        if(!isMatch){
            return res.status(400).json(responseModel({statusCode:400, success:false, message:'Invalid User'}));
        }
        const token=jwt.sign({userId:user._id}, process.env.JWT_SECRET, {expiresIn:'1h'});
        res.status(200).json(responseModel({statusCode:200, success:true, message:'Login successfully', data:{token}}));
    }
    catch(error){
          console.log("LOGIN ERROR:", error); 
        res.status(500).json(responseModel({statusCode:500, success:false, message:error.message}));
    }
}

module.exports={registerUser, loginUser};
