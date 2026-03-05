const express = require('express');
const router = express.Router();
const Module = require('../models/Module');

// Get all modules
router.get('/', async (req, res) => {
  try {
    const modules = await Module.find();
    res.json(modules);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching modules', error: error.message });
  }
});

// Create a new module (for admin purposes)
router.post('/', async (req, res) => {
  try {
    const { moduleCode, moduleName, description, credits, fee, availableSeats } = req.body;
    
    const module = new Module({
      moduleCode,
      moduleName,
      description,
      credits,
      fee,
      availableSeats,
    });

    await module.save();
    res.status(201).json({ message: 'Module created successfully', module });
  } catch (error) {
    res.status(500).json({ message: 'Error creating module', error: error.message });
  }
});

module.exports = router;