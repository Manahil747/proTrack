const mongoose=require('mongoose');

const notificationSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }, 
  message: { type: String, required: true },  
  type: { type: String, enum: ['task', 'comment', 'project'], required: true }, 
  isRead: { type: Boolean, default: false }, 
  relatedTask: { type: mongoose.Schema.Types.ObjectId, ref: 'Task' }, 
  relatedProject: { type: mongoose.Schema.Types.ObjectId, ref: 'Project' },
}, { timestamps: true });


module.exports=mongoose.model('Notification', notificationSchema)