const mongoose = require('mongoose');

/**
 * Task Model
 * Represents a homework task/lesson for students
 * Can be Scratch (remix link) or Python (text/code submission)
 */
const taskSchema = new mongoose.Schema({
  // Title of the task (e.g., "Make a Cat Dance!")
  title: {
    type: String,
    required: true,
    trim: true
  },
  // Short description of what the student needs to do
  description: {
    type: String,
    required: true,
    trim: true
  },
  // Course category: 'scratch' or 'python'
  category: {
    type: String,
    enum: ['scratch', 'python'],
    required: true
  },
  // For Scratch tasks: original Scratch project link
  scratchLink: {
    type: String,
    trim: true,
    default: ''
  },
  // For Python tasks: starter code or instructions
  starterCode: {
    type: String,
    default: ''
  },
  // Difficulty level for kids
  difficulty: {
    type: String,
    enum: ['easy', 'medium', 'hard'],
    default: 'easy'
  },
  // Whether this task is visible to students
  isActive: {
    type: Boolean,
    default: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Task', taskSchema);
