const express = require('express');
const Project = require('../models/Project');
const { body, validationResult } = require('express-validator');
const router = express.Router();

// Simple auth middleware for this file
const auth = async (req, res, next) => {
  try {
    const authHeader = req.header('Authorization');
    if (!authHeader) {
      return res.status(401).json({ error: 'Access denied. No token provided.' });
    }

    const token = authHeader.replace('Bearer ', '');
    const jwt = require('jsonwebtoken');
    const User = require('../models/User');
    
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.userId);
    
    if (!user || !user.isActive) {
      return res.status(401).json({ error: 'Access denied.' });
    }

    req.userId = decoded.userId;
    req.userRole = decoded.role;
    req.user = user;
    next();
  } catch (error) {
    res.status(401).json({ error: 'Access denied. Invalid token.' });
  }
};

// Get all public projects (no auth required)
router.get('/public', async (req, res) => {
  try {
    const projects = await Project.find({ publicVisible: true })
      .populate('createdBy', 'name organization')
      .sort({ createdAt: -1 })
      .limit(50);

    res.json({
      projects,
      count: projects.length,
      message: 'Public projects retrieved successfully'
    });
  } catch (error) {
    console.error('Public projects fetch error:', error);
    res.status(500).json({ error: 'Failed to fetch public projects' });
  }
});

// Get projects based on user role (authenticated)
router.get('/', auth, async (req, res) => {
  try {
    let query = {};
    
    // Role-based filtering
    switch (req.userRole) {
      case 'NGO/Community/Panchayat':
        query.createdBy = req.userId;
        break;
      case 'Verifier':
        query.verifier = req.userId;
        break;
      case 'NCCR Admin':
        // Can see all projects
        break;
      default:
        query.publicVisible = true;
    }

    const projects = await Project.find(query)
      .populate('createdBy', 'name organization')
      .sort({ createdAt: -1 });

    res.json({
      projects,
      count: projects.length,
      userRole: req.userRole
    });
  } catch (error) {
    console.error('Projects fetch error:', error);
    res.status(500).json({ error: 'Failed to fetch projects' });
  }
});

// Create new project
router.post('/', auth, [
  body('name').trim().notEmpty().withMessage('Project name is required'),
  body('location').trim().notEmpty().withMessage('Location is required'),
  body('coordinates.lat').isFloat({ min: -90, max: 90 }).withMessage('Valid latitude required'),
  body('coordinates.lng').isFloat({ min: -180, max: 180 }).withMessage('Valid longitude required'),
  body('area').isFloat({ min: 0 }).withMessage('Valid area required'),
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        error: 'Validation failed',
        details: errors.array()
      });
    }

    const projectData = {
      ...req.body,
      createdBy: req.userId,
      status: 'Planning',
      approvalStatus: 'Pending'
    };

    const project = new Project(projectData);
    
    // Calculate projected credits if species provided
    if (projectData.species && projectData.species.length > 0) {
      project.calculateProjectedCredits();
    }

    await project.save();

    await project.populate('createdBy', 'name organization');

    res.status(201).json({
      message: 'Project created successfully',
      project
    });

  } catch (error) {
    console.error('Project creation error:', error);
    res.status(500).json({ error: 'Failed to create project' });
  }
});

// Get project by ID
router.get('/:id', auth, async (req, res) => {
  try {
    const project = await Project.findById(req.params.id)
      .populate('createdBy', 'name organization');

    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    res.json({ project });
  } catch (error) {
    console.error('Project fetch error:', error);
    res.status(500).json({ error: 'Failed to fetch project' });
  }
});

module.exports = router;
