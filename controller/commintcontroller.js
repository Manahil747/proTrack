const responseModel=require('../utils/responseModel');
const createNotification = require('../utils/createNotification');
const Comments=require('../models/comments');
const Task=require('../models/task');

//addComments
const addComments=async(req,res)=>{
    try{

        const {taskId}=req.params;
        const {text}=req.body;
         const task= await Task.findById(taskId);
        if(!task){
         return res.status(404).json(responseModel({statusCode:404, success:false, message:'Task not found!'}))
        }

        const comment=new Comments({taskId, text, author:req.user.userId})
        const addcomment=await comment.save();
        //task assignee
          const tasks = await Task.findById(taskId).populate('assignedTo project');

        res.status(201).json(responseModel({statusCode:201, success:true, data:addcomment, message:'Comments are added successfully!'}))
             const notifiedUsers = new Set();
             if (tasks.assignedTo && tasks.assignedTo._id.toString() !== req.user.userId) {
             notifiedUsers.add(tasks.assignedTo._id.toString());
    }
              if (tasks.project.owner.toString() !== req.user.userId) {
      notifiedUsers.add(tasks.project.owner.toString());
    }
            for (let userId of notifiedUsers) {
       await createNotification(
        userId,
        `New comment on task "${tasks.title}"`,
        'Comment',
        tasks._id,
        tasks.project._id
      );
    }
    }
    catch(error){
        res.status(400).json(responseModel({statusCode:400, success:false, message:error.message}));
    }
}

//get comments
const getComments=async(req,res)=>{
    try{

        const {taskId}=req.params;
        const getcomment=await Comments.find({taskId}).populate('author', 'name email').sort({createdAt:-1});
        if(!getcomment || getcomment.length===0){
            res.status(404).json(responseModel({statusCode:404, success:false, message:'comments not found'}));
        }
        res.status(200).json(responseModel({statusCode:200, success:true, data:getcomment, message:'comments get successfully!'}))

    }
    catch(error){
        res.status(400).json(responseModel({statusCode:400, success:false, message:error.message}))
    }
}

//updateComments
const updateComments=async(req,res)=>{
    try{

        const {id}=req.params;
        const {text}=req.body;
        const comment=await Comments.findById(id);
        if(!comment){
           res.status(404).json(responseModel({statusCode:404, success:false, message:'comments not found'}));
        }
        if(comment.author.toString()!==req.user.userId){
            
      return res.status(403).json(
        responseModel({
          statusCode: 403,
          success: false,
          message: "Not authorized to update comment"
        })
      );
    }
      comment.text= text || comment.text;
      const updated=await comment.save();
          res.status(200).json(
      responseModel({
        statusCode: 200,
        success: true,
        data: updated,
        message: "Comment updated successfully!"
      })
    );

        }
    
    catch(error){
        res.status(400).json(responseModel({statusCode:400, success:false, message:error.message}));
    }
}

//deleteComments

const deleteComment = async (req, res) => {
  try {
    const { id } = req.params; 

    const comment = await Comments.findById(id);
    if (!comment) {
      return res.status(404).json(
        responseModel({
          statusCode: 404,
          success: false,
          message: "Comment not found"
        })
      );
    }

    if (comment.author.toString() !== req.user.userId) {
      return res.status(403).json(
        responseModel({
          statusCode: 403,
          success: false,
          message: "Not authorized to delete this comment"
        })
      );
    }

    await comment.deleteOne();

    res.status(200).json(
      responseModel({
        statusCode: 200,
        success: true,
        message: "Comment deleted successfully!"
      })
    );
  } catch (error) {
    res.status(500).json(
      responseModel({
        statusCode: 500,
        success: false,
        message: error.message
      })
    );
  }
};



module.exports= {addComments, getComments, updateComments, deleteComment}