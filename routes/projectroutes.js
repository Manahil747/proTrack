const express = require("express");
const router = express.Router();
const { createProject, getProjects, getProjectsSummary } = require('../controller/projectcontroller');
const authMiddleware = require('../middleware/auth');
// const authRoles=require('../middleware/authorizeRoles');

// Protected routes
router.post("/projects", authMiddleware, createProject);
router.get("/projects", authMiddleware, getProjects);
router.get("/projects/summary",authMiddleware, getProjectsSummary);

module.exports = router;
