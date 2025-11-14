const responseModel=require('../utils/responseModel');
const Task=require('../models/task');
const mongoose=require('mongoose');


//getStatusSummary
const getStatusSummary = async (req, res) => {
  try {
    const userId = req.user.userId; 
    const summary = await Task.aggregate([
      {
        $lookup: {
          from: "projects",
          localField: "project",
          foreignField: "_id",
          as: "projectDetails",
        },
      },
      { $unwind: "$projectDetails" },
      { $match: { "projectDetails.owner": new mongoose.Types.ObjectId(userId) } },

      {
        $group: {
          _id: "$status",
          count: { $sum: 1 },
        },
      },

      {
        $project: {
          _id: 0,
          status: "$_id",
          count: 1,
        },
      },
    ]);

    res
      .status(200)
      .json(
        responseModel({
          statusCode: 200,
          success: true,
          data: summary,
          message: "Status summary fetched successfully!",
        })
      );
  } catch (error) {
    res
      .status(500)
      .json(
        responseModel({
          statusCode: 500,
          success: false,
          message: error.message,
        })
      );
  }
};

//getPrioritySummary

const getPrioritySummary = async (req, res) => {
  try {
    const userId = req.user.userId;

    const summary = await Task.aggregate([

      {
        $lookup: {
          from: "projects",
          localField: "project",
          foreignField: "_id",
          as: "projectDetails",
        },
      },
      { $unwind: "$projectDetails" },

      { $match: { "projectDetails.owner": new mongoose.Types.ObjectId(userId) } },

      {
        $group: {
          _id: "$priority",
          count: { $sum: 1 },
        },
      },

      {
        $project: {
          _id: 0,
          priority: "$_id",
          count: 1,
        },
      },
    ]);

    res.status(200).json(
      responseModel({
        statusCode: 200,
        success: true,
        data: summary,
        message: "Priority summary fetched successfully!",
      })
    );
  } catch (error) {
    res.status(500).json(
      responseModel({
        statusCode: 500,
        success: false,
        message: error.message,
      })
    );
  }
};


/////////DueSoonTasks/////////

const getDueSoonTasks = async (req, res) => {
  try {
    const userId = req.user.userId;
    const today = new Date();
    const next7Days = new Date();
    next7Days.setDate(today.getDate() + 7);

    const tasks = await Task.aggregate([
      {
        $lookup: {
          from: "projects",
          localField: "project",
          foreignField: "_id",
          as: "projectDetails",
        },
      },
      { $unwind: "$projectDetails" },

      {
        $match: {
          "projectDetails.owner": new mongoose.Types.ObjectId(userId),
          dueDate: { $gte: today, $lte: next7Days },
        },
      },

      {
        $project: {
          _id: 0,
          taskTitle: "$title",
          status: 1,
          priority: 1,
          dueDate: 1,
          projectTitle: "$projectDetails.title",
        },
      },
      { $sort: { dueDate: 1 } },
    ]);

    res.status(200).json(
      responseModel({
        statusCode: 200,
        success: true,
        data: tasks,
        message: "Upcoming tasks fetched successfully!",
      })
    );
  } catch (error) {
    res.status(500).json(
      responseModel({
        statusCode: 500,
        success: false,
        message: error.message,
      })
    );
  }
};

//completed tasks over time -line chart//

const getProductivityTrend=async(req, res)=>{
  try{
    const userId=req.user.userId;
    const trend = await Task.aggregate([
      {
        $lookup:{
          from:'projects',
          localField:'project',
          foreignField:'_id',
          as:'projectDetails'
        }
      },
      { $unwind:'projectDetails'},
      {
        $match:{ 'projectDetails.owner':new mongoose.Types.ObjectId(userId),
          status:'done'
        }
      },
      {
        $group:{
          _id:{
            $dateToString:{format:'%Y-%m-%d', date:'$updatedAt'}
          }
        },
        completedTasks:{$sum:1}
      },
      { $sort:{'_id':1}},
      {
        $project:{
          _id:0,
          date:'$_id',
          completedTasks:1,

        }
      },

    ]);
    res.status(200).json(
      responseModel({
        statusCode:200,
        success:true,
        data:trend,
        message:'Productivity trend fetched successfully'
      })
    );
  }
  catch(error){
    res.status(500).json(
      responseModel({
        statusCode:500,
        success:false,
        message:error.message
      })
    )
  }
}

module.exports= {getStatusSummary, getPrioritySummary, getDueSoonTasks, getProductivityTrend}