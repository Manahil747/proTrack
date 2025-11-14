const { match } = require('assert');
const Project=require('../models/project');
const Task=require('../models/task');
const responseModel=require('../utils/responseModel');

//create Project
const createProject=async(req,res)=>{
    try{
        const{title,description}=req.body;
        const newProject=new Project({
            title,
            description,
            owner:req.user.userId
        });
        await newProject.save();
        
    res.status(201).json(responseModel({
      statusCode: 201,
      success: true,
      message: "Project created successfully",
      data: newProject
    }));

    }
    catch(error){
         res.status(500).json(responseModel({
      statusCode: 500,
      success: false,
      message: "Server error",
      data: error.message
    }));
    }
}


//getProjects
const getProjects = async (req, res) => {
  try {
    const projects = await Project.find({
      members: req.user.userId
    }).populate("owner", "name email");

    res.status(200).json(responseModel({
      statusCode: 200,
      success: true,
      message: "Projects fetched successfully",
      data: projects
    }));
  } catch (error) {
    res.status(500).json(responseModel({
      statusCode: 500,
      success: false,
      message: "Server error",
      data: error.message
    }));
  }
};


//getProjectsSummary
const getProjectsSummary=async(req,res)=>{
  try{
    const {projectId, startDate, endDate}=req.query;
    const matchTask={};
    if(projectId){
      matchTask.project= new mongoose.Types.ObjectId(projectId);
    }
    if(startDate && endDate){
      matchTask.createdAt={
           $gte: new Date(startDate),
           $lte: new Date(endDate)
      };
    }
    const summary=await Task.aggregate([
      { $match: matchTask },
      {
        $group:{
          _id:'$project',
          totalTasks:{$sum:1},
          todoTasks:{$sum:{$cond:[{$eq:['$status','todo']},1,0]}},
          inProgressTasks:{
            $sum:{$cond:[{$eq:['$status','in-progress']},1,0]}
          },
          doneTasks:{$sum:{$cond:[{$eq:['$status','done']},1,0]}},
          highPriorityTasks:{$sum:{$cond:[{$eq:['$priority', 'high']},1,0]}} }
      },
      {
        $lookup:{
          from:'projects',
          localField:'_id',
          foreignField:'_id',
          as:'projectDetails'
        }
      },
      {
        $unwind:'$projectDetails'
      },
      {
        $match: {
        'projectDetails.owner': new mongoose.Types.ObjectId(req.user.userId)
                }
      },
      {
        $project:{
          _id:0,
           projectTitle: '$projectDetails.title',
          totalTasks: 1,
          todoTasks: 1,
          inProgressTasks: 1,
          doneTasks:1,
          highPriorityTasks: 1
        }
      }
    ]);
    res.status(200).json(responseModel({statusCode:200, success:true, data:summary, message:'Project summary fetched successfully!'}));
  }
  catch(error){
    res.status(500).json(responseModel({statusCode:500, success:false, message:error.message}));
  }
}





module.exports = { createProject, getProjects, getProjectsSummary };