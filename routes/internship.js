const express = require('express');
const Internship = require('../models/Internship');
const router = express.Router();

// 1. ADD NEW INTERNSHIP
router.post('/', async (req, res) => {
  try {
    const newInternship = new Internship(req.body);
    const savedInternship = await newInternship.save();
    res.status(201).json(savedInternship);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 2. GET ALL INTERNSHIPS
router.get('/', async (req, res) => {
  try {
    // Sabse nayi internships pehle aayengi (createdAt: -1)
    const internships = await Internship.find().sort({ createdAt: -1 });
    res.status(200).json(internships);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;