const mongoose=require('mongoose');

const commentSchema=new mongoose.Schema({
   taskId:{type:mongoose.Schema.Types.ObjectId, ref:'Task', required:true},
   author:{type:mongoose.Schema.Types.ObjectId, ref:'User', required:true},
   text:{type:String, required:true}

}, {timestamps:true});

exports.module=mongoose.model('Comments', commentSchema);