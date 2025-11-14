const responseModel=require("../utils/responseModel");
const Project = require('../models/project');
const createNotification = require('../utils/createNotification');
const member=require('../models/member');


//addmember
const addMember=async(req,res)=>{
    try{
        const {projectId}=req.params;
        const {userId, role}=req.body;
           const project = await Project.findById(projectId);
    if (!project) {
      return res
        .status(404)
        .json(responseModel({ statusCode: 404, success: false, message: 'Project not found!' }));
    }


        const memberAdd=await member.create({projectId, userId, role})
        res.status(201).json(responseModel({ statusCode:201, success:true, data:memberAdd, message:'Member added successfully!'}));
    
        if (userId && userId.toString() !== req.user.userId) {
      createNotification(
        userId,
        `You have been added to project "${project.title}" as ${role}`,
        'project',
        null,
        projectId
      );
        }
    }
    catch(error){
        res.status(400).json(responseModel({statusCode:400, success:false, message:error.message}))
    }
}

//GetMembers
const getMembers=async(req,res)=>{
    try{
        const getmember= await member.find({projectId:req.params.projectId}).populate('userId', 'name email');
        res.status(200).json(responseModel({statusCode:200, success:true, data:getmember, message:'Get all members of project', document:getmember.length}))
    }
    catch(error){
        res.status(400).json(responseModel({statusCode:400, success:false, message:error.message}))
    }
}

module.exports={addMember, getMembers}