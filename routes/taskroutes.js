const express=require('express');
const router=express.Router();
const {createTask, getAllTasks, getTaskById, getTaskByStatus ,updateTask, updateStatus,deleteTask}=require('../controller/taskcontroller');
const authRoles=require('../middleware/authorizeRoles');
const authMiddleware=require('../middleware/auth');

//routes
router.post('/:projectId/task', authMiddleware, authRoles('admin','owner'), createTask);
router.get('/:projectId/task',getAllTasks);
router.get('/tasks/:id',getTaskById);
router.get('/tasks/status/:status', getTaskByStatus);
router.put('/tasks/:id', authRoles('admin','owner') ,updateTask);
router.put('/tasks/:id/status', authRoles('admin','owner') ,updateStatus);
router.delete('/tasks/:id', authRoles('owner'),deleteTask);

module.exports=router;