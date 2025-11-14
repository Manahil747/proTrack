const express=require('express');
const router=express.Router();
const auth=require('../middleware/auth');

const {getStatusSummary, getPrioritySummary, getDueSoonTasks, getProductivityTrend}=require("../controller/dashboardController");

router.get('/statusSummary', auth, getStatusSummary);
router.get('/prioritySummary', auth, getPrioritySummary);
router.get('/dueSoonTasks', auth, getDueSoonTasks);
router.get('/productivityTrend', auth, getProductivityTrend);

module.exports=router;