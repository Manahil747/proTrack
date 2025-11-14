const express=require("express");
const dbconnection=require("./db");
const app=express();
app.use(express.json());
const authRoutes=require('./routes/authroutes');
const projectRoutes = require('./routes/projectroutes');
const taskRoutes = require('./routes/taskroutes');
const memberRoute=require('./routes/memberroutes');
const commentRoutes=require('./routes/commentsroutes');
const dashboardRoutes=require('./routes/daskboardRoutes');
const notificationRoutes=require('./routes/notificationRoutes');

//Routes
app.use("/api", projectRoutes);
app.use('/api',authRoutes);
app.use('/api',taskRoutes);
app.use('/api',memberRoute);
app.use('/api',commentRoutes);
app.use('/api', dashboardRoutes);
app.use('/api',notificationRoutes);

dbconnection();


module.exports=app;
