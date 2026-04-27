const express = require('express');
const router = express.Router();
const Job = require('../models/Job');
const Candidate = require('../models/Candidate');
const Match = require('../models/Match');
const authMiddleware = require('../middleware/authMiddleware');

// Create a new job
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { title, description, requiredSkills } = req.body;

    const newJob = new Job({
      title,
      description,
      requiredSkills: Array.isArray(requiredSkills) ? requiredSkills : requiredSkills.split(',').map(s => s.trim()),
      createdBy: req.user.id
    });

    await newJob.save();
    res.status(201).json(newJob);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get all jobs
router.get('/', authMiddleware, async (req, res) => {
  try {
    const jobs = await Job.find().sort({ createdAt: -1 });
    res.json(jobs);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Calculate matches for a specific job
router.get('/:id/matches', authMiddleware, async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    const candidates = await Candidate.find();
    
    // Simple matching algorithm
    const matches = [];
    
    for (const candidate of candidates) {
      const candidateSkills = candidate.skills.map(s => s.toLowerCase());
      const jobSkills = job.requiredSkills.map(s => s.toLowerCase());
      
      let matchedSkills = 0;
      jobSkills.forEach(skill => {
        if (candidateSkills.includes(skill)) {
          matchedSkills++;
        }
      });
      
      const score = jobSkills.length > 0 
        ? Math.round((matchedSkills / jobSkills.length) * 100) 
        : 0;
        
      // Update or create match record
      const matchData = await Match.findOneAndUpdate(
        { candidateId: candidate._id, jobId: job._id },
        { matchScore: score },
        { upsert: true, new: true }
      ).populate('candidateId');
      
      matches.push(matchData);
    }
    
    // Sort matches by highest score first
    matches.sort((a, b) => b.matchScore - a.matchScore);
    
    res.json(matches);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;
