const express = require("express");
const router = express.Router();

const {
  getProjects,
  getProject,
  updateProject,
  deleteProject,
} = require("../controllers/project.controller");

const { protect } = require("../middlewares/auth.middleware");
const { authorize } = require("../middlewares/role.middleware");

// All routes protected and only for admin
router.use(protect, authorize("admin"));

// Get all projects (all users)
router.get("/", async (req, res) => {
  try {
    const projects = await require("../models/project.model").find({ deleted: false });
    res.status(200).json(projects);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

// Get single project by ID
router.get("/:id", async (req, res) => {
  try {
    const project = await require("../models/project.model").findOne({
      _id: req.params.id,
      deleted: false,
    });

    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }

    res.status(200).json(project);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

// Update project by ID
router.put("/:id", async (req, res) => {
  try {
    const { name, description } = req.body;

    const project = await require("../models/project.model").findOneAndUpdate(
      { _id: req.params.id },
      { name, description },
      { new: true }
    );

    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }

    res.status(200).json(project);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

// Soft delete project by ID
router.delete("/:id", async (req, res) => {
  try {
    const project = await require("../models/project.model").findOneAndUpdate(
      { _id: req.params.id },
      { deleted: true },
      { new: true }
    );

    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }

    res.status(200).json({ message: "Project deleted (soft delete)" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
