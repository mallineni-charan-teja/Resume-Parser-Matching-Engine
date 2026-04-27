const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const pdfParse = require('pdf-parse');
const mammoth = require('mammoth');
const Candidate = require('../models/Candidate');
const authMiddleware = require('../middleware/authMiddleware');

// Setup multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = 'uploads/';
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir);
    }
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit
  fileFilter: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    if (ext === '.pdf' || ext === '.doc' || ext === '.docx') {
      cb(null, true);
    } else {
      cb(new Error('Only PDF and DOCX files are allowed'));
    }
  }
});

// Helper function to extract text
const extractText = async (filePath) => {
  const ext = path.extname(filePath).toLowerCase();
  
  if (ext === '.pdf') {
    const dataBuffer = fs.readFileSync(filePath);
    const data = await pdfParse(dataBuffer);
    return data.text;
  } else if (ext === '.docx') {
    const result = await mammoth.extractRawText({ path: filePath });
    return result.value;
  }
  return '';
};

// Very basic NLP / Keyword extraction mock
const extractSkills = (text) => {
  const commonSkills = ['javascript', 'react', 'node.js', 'python', 'java', 'c++', 'aws', 'docker', 'kubernetes', 'typescript', 'mongodb', 'sql', 'css', 'html', 'express'];
  const textLower = text.toLowerCase();
  
  return commonSkills.filter(skill => textLower.includes(skill));
};

// Upload and parse resume
router.post('/upload', authMiddleware, upload.single('resume'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }

    const filePath = req.file.path;
    const extractedText = await extractText(filePath);
    
    // In a real system, you would use an LLM or specialized API to extract this
    const extractedSkills = extractSkills(extractedText);
    
    // Create candidate record
    const newCandidate = new Candidate({
      name: req.body.name || req.file.originalname.split('.')[0], // Basic fallback
      email: req.body.email || '',
      skills: extractedSkills,
      resumeFile: filePath,
      parsedData: { text: extractedText.substring(0, 500) + '...' } // Store part of it for safety
    });

    await newCandidate.save();

    res.status(201).json({ 
      message: 'Resume uploaded and parsed successfully',
      candidate: newCandidate
    });
  } catch (error) {
    console.error('Upload error:', error);
    res.status(500).json({ message: 'Error processing resume', error: error.message });
  }
});

// Get all candidates
router.get('/', authMiddleware, async (req, res) => {
  try {
    const candidates = await Candidate.find().sort({ createdAt: -1 });
    res.json(candidates);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;
