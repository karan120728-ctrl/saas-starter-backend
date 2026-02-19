const express = require("express");
const router = express.Router();
const { body } = require("express-validator");
const { validateRequest } = require("../middlewares/validate.middleware");

const {
  createProject,
  getProjects,
  getProject,
  updateProject,
  deleteProject,
} = require("../controllers/project.controller");

const { protect } = require("../middlewares/auth.middleware");

// Create project with validation
router.post(
  "/",
  protect,
  [
    body("name").notEmpty().withMessage("Project name is required"),
    body("description")
      .optional()
      .isString()
      .withMessage("Description must be a string"),
  ],
  validateRequest,
  createProject
);

// Update project with validation
router.put(
  "/:id",
  protect,
  [
    body("name").notEmpty().withMessage("Project name is required"),
    body("description")
      .optional()
      .isString()
      .withMessage("Description must be a string"),
  ],
  validateRequest,
  updateProject
);

// Get all projects
router.get("/", protect, getProjects);

// Get single project
router.get("/:id", protect, getProject);

// Delete project
router.delete("/:id", protect, deleteProject);

module.exports = router;
