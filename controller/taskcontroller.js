const Task=require('../models/task');
const responseModel=require('../utils/responseModel');
const createNotification = require('../utils/createNotification');

//create Task
const createTask = async(req,res)=>{
    try{
        const {title, description, status, priority, assignedTo}= req.body;
        const {projectId}=req.params;
        const task=new Task({title, description, status, priority, assignedTo, project:projectId});
        const saveTask=await task.save();
        res.status(201).json(responseModel({statusCode:201, success:true, data:saveTask, message:'Task data added'}))
        // if(assignedTo){
        //     //send notification to assigned user
        //     await Notification.create({
        //         user:assignedTo,
        //         message:`You have been assigned a new task: ${title}`,
        //         type:'task',
        //         relatedTask:saveTask._id,
        //         relatedProject: projectId
        //     });
        // }
        if(assignedTo){
  await createNotification(
    assignedTo,
    `You have been assigned a new task: ${title}`,
    'task',
    saveTask._id,
    projectId
  );
}
    }
    catch(error){
        res.status(400).json(responseModel({statusCode:400, success:false, message:error.message}));
    }
}

//getAllTasks
const getAllTasks=async(req,res)=>{
    try{
       const getTask=await Task.find({project:projectId}).populate('project').populate('assignedTo')
       res.status(200).json(responseModel({statusCode:200, success:true, data:getTask, message:'Get all taskdata successfully',documents:getTask.length}))
    }
    catch(error){
        res.status(400).json(responseModel({statusCode:400, success:false, message:error.message}))
    }
}

//getTaskById
const getTaskById = async (req, res) => {
    try {
        const task = await Task.findById(req.params.id).populate('project').populate('assignedTo');
        if (!task) return res.status(404).json({ message: 'Task not found' });
        res.status(200).json(responseModel({statusCode:200, success:true, data:task, message:'Task get by Id successfully!'}));
    } catch (error) {
        res.status(500).json(responseModel({statusCode:500, success:false, message:error.message}));
    }
};


//get task based on status

const getTaskByStatus=async(req,res)=>{
    try{
        const {status}=req.params;
        let filter={};
        if(status){
            filter.status=status;
        }
        const tasks=await Task.find(filter).populate('project').populate('assignedTo');
        res.status(200).json(responseModel({statusCode:200, success:true, data:tasks, message:'Tasks fetched successfully', documents:tasks.length}));
    }
    catch(error){
        res.status(500).json(responseModel({statusCode:500, success:false, message:error.message}));
    }
}

//updateTask
const updateTask = async (req, res) => {
    try {
        const updatedTask = await Task.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true } 
        );
        if (!updatedTask) return res.status(404).json({ message: 'Task not found' });
        res.status(200).json(responseModel({statusCode:200, success:true, data:updatedTask, message:'Task updated successfully!'}));
    } catch (error) {
          res.status(400).json(responseModel({statusCode:400, success:false, message:error.message}));
    }
};

//update Status Of Task
const updateStatus=async(req,res)=>{
    try{
        const {id}=req.params;
        const {status}=req.body;
        const taskStatus=await Task.findById(id);
        if(!Task){
            res.status(404).json(responseModel({statusCode:404, success:false, message:'Task not found!'}))
        }
        if(Task.assignedTo.toString()!==req.user.userId){
            res.status(403).json(responseModel({statusCode:403, success:false, message:'Not allow to update status'}))
        }
        Task.status==status;
        await Task.save();
        res.status(200).json(responseModel({statusCode:200, success:true, data:taskStatus, message:'Task status updated successfully!'}))

    }
    catch(error){
        res.status(400).json(responseModel({statusCode:400, success:false, message:error.message}));  
    }
}

//deletetask
const deleteTask = async (req, res) => {
    try {
        const deletedTask = await Task.findByIdAndDelete(req.params.id);
        if (!deletedTask) return res.status(404).json({ message: 'Task not found' });
       res.status(200).json(responseModel({statusCode:200, success:true, message:'Task deleted successfully!'}));
    } catch (error) {
       res.status(500).json(responseModel({statusCode:500, success:false, message:error.message}));
    }
};



module.exports={createTask, getAllTasks,getTaskById, updateTask, updateStatus, deleteTask, getTaskByStatus };