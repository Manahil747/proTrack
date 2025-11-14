const notification= require("../models/notification");
const responseModel=require('../utils/responseModel');

//getUserNotifications
const getUserNotifications=async(req,res)=>{
    try{
        const notifications=await notification.find({user:req.user.userId}).sort({createdAt:-1});
        res.status(200).json(responseModel({
            statusCode:200,
            success:true,
            message:'Notification fetched successfully',
            data:notifications
        }))
    }
    catch(error){
        res.status(500).json(responseModel({
            statusCode:500,
            success:false,
            message:'Server error',
            data:error.message
        }))
    }
}

//Mark Notification as Read
const markNotificationRead=async(req,res)=>{
    try{
        const notificationId=req.params.id;
        const notify=await notification.findById(notificationId)
        if(!notify){
            return res.status(404).json(responseModel({
                statusCode:404,
                success:false,
                message:'Notification not found'
            }))
        }
        notify.isRead=true;
        await notify.save();
        res.status(200).json(responseModel({
            statusCode:200,
            success:true,
            message:'Notification marked as read!'
        })
    )}
    catch(error){
          res.status(500).json(responseModel({
            statusCode:500,
            success:false,
            message:error.message
          }));
    }
};

module.exports={ getUserNotifications, markNotificationRead};