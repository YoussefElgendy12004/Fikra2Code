const mongoose = require('mongoose');

/**
 * Submission Model
 * Tracks student homework submissions
 * For Scratch: stores the remix project link
 * For Python: stores the submitted code/text
 */
const submissionSchema = new mongoose.Schema({
  // The student who submitted (reference to User model)
  student: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  // The task this submission is for (reference to Task model)
  task: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Task',
    required: true
  },
  // For Scratch: the remix URL the student created
  scratchRemixLink: {
    type: String,
    trim: true,
    default: ''
  },
  // For Python: the code/text the student submitted
  pythonCode: {
    type: String,
    default: ''
  },
  // Whether this submission is completed
  isCompleted: {
    type: Boolean,
    default: false
  },
  // When it was submitted
  submittedAt: {
    type: Date,
    default: Date.now
  }
});

// Make sure one student can only submit once per task
submissionSchema.index({ student: 1, task: 1 }, { unique: true });

module.exports = mongoose.model('Submission', submissionSchema);
