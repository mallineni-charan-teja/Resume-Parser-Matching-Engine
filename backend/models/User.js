const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true
  },
  password: {
    type: String,
    required: true
  },
  company_name: {
    type: String,
    required: false
  },
  role: {
    type: String,
    enum: ['recruiter', 'admin'],
    default: 'recruiter'
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('User', userSchema);
