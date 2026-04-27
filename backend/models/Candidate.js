const mongoose = require('mongoose');

const candidateSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: false
  },
  skills: [{
    type: String
  }],
  education: {
    type: String
  },
  experience: {
    type: String
  },
  resumeFile: {
    type: String,
    required: true // Path or reference to the uploaded file
  },
  parsedData: {
    type: Object // Full parsed text or additional data
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Candidate', candidateSchema);
