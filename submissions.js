const express = require('express');
const router = express.Router();
const { auth, adminOnly } = require('../middleware/auth');

/**
 * POST /api/submissions
 * Student submits homework for a task (Firestore)
 */
router.post('/', auth, async (req, res) => {
  try {
    const db = req.app.get('firestore');
    const { taskId, scratchRemixLink, pythonCode } = req.body;

    if (!taskId) {
      return res.status(400).json({ message: 'Task ID is required' });
    }

    // Check if task exists in Firestore
    const taskDoc = await db.collection('tasks').doc(taskId).get();
    if (!taskDoc.exists) {
      return res.status(404).json({ message: 'Task not found' });
    }
    const task = { _id: taskDoc.id, ...taskDoc.data() };

    // Check if student already submitted for this task
    const existingQuery = await db.collection('submissions')
      .where('student', '==', req.user.id)
      .where('task', '==', taskId)
      .get();

    if (!existingQuery.empty) {
      // Update existing submission
      const existingDoc = existingQuery.docs[0];
      const updateData = { isCompleted: true, submittedAt: new Date() };
      
      if (task.category === 'scratch') {
        if (!scratchRemixLink) {
          return res.status(400).json({ message: 'Scratch remix link is required' });
        }
        updateData.scratchRemixLink = scratchRemixLink;
      } else if (task.category === 'python') {
        if (!pythonCode || pythonCode.trim() === '') {
          return res.status(400).json({ message: 'Python code is required' });
        }
        updateData.pythonCode = pythonCode;
      }
      
      await db.collection('submissions').doc(existingDoc.id).update(updateData);
      const updatedDoc = await db.collection('submissions').doc(existingDoc.id).get();
      
      return res.json({
        message: 'Submission updated!',
        submission: { _id: existingDoc.id, ...updatedDoc.data() }
      });
    }

    // Create new submission
    const submissionData = {
      student: req.user.id,
      task: taskId,
      isCompleted: true,
      submittedAt: new Date()
    };

    if (task.category === 'scratch') {
      if (!scratchRemixLink) {
        return res.status(400).json({ message: 'Scratch remix link is required' });
      }
      submissionData.scratchRemixLink = scratchRemixLink;
    } else if (task.category === 'python') {
      if (!pythonCode || pythonCode.trim() === '') {
        return res.status(400).json({ message: 'Python code is required' });
      }
      submissionData.pythonCode = pythonCode;
    }

    const docRef = await db.collection('submissions').add(submissionData);
    const newDoc = await docRef.get();
    
    res.status(201).json({
      message: 'Homework submitted successfully!',
      submission: { _id: docRef.id, ...newDoc.data() }
    });
  } catch (error) {
    console.error('Submit error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

/**
 * GET /api/submissions/my
 * Student views their own submissions from Firestore
 */
router.get('/my', auth, async (req, res) => {
  try {
    const db = req.app.get('firestore');
    const submissionsQuery = await db.collection('submissions')
      .where('student', '==', req.user.id)
      .orderBy('submittedAt', 'desc')
      .get();
    
    // Get task details for each submission
    const submissions = await Promise.all(submissionsQuery.docs.map(async (doc) => {
      const data = doc.data();
      const taskDoc = await db.collection('tasks').doc(data.task).get();
      return {
        _id: doc.id,
        ...data,
        task: taskDoc.exists ? { _id: taskDoc.id, ...taskDoc.data() } : null
      };
    }));
    
    res.json({ submissions });
  } catch (error) {
    console.error('Get my submissions error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

/**
 * GET /api/submissions/task/:taskId
 * Student checks if they've submitted a specific task
 */
router.get('/task/:taskId', auth, async (req, res) => {
  try {
    const db = req.app.get('firestore');
    const submissionQuery = await db.collection('submissions')
      .where('student', '==', req.user.id)
      .where('task', '==', req.params.taskId)
      .get();
    
    if (submissionQuery.empty) {
      return res.json({ submission: null });
    }
    
    const doc = submissionQuery.docs[0];
    const data = doc.data();
    const taskDoc = await db.collection('tasks').doc(data.task).get();
    
    res.json({
      submission: {
        _id: doc.id,
        ...data,
        task: taskDoc.exists ? { _id: taskDoc.id, ...taskDoc.data() } : null
      }
    });
  } catch (error) {
    console.error('Get submission by task error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

/**
 * GET /api/submissions
 * Admin: View all submissions (Firestore)
 */
router.get('/', auth, adminOnly, async (req, res) => {
  try {
    const db = req.app.get('firestore');
    const submissionsQuery = await db.collection('submissions')
      .orderBy('submittedAt', 'desc')
      .get();
    
    const submissions = await Promise.all(submissionsQuery.docs.map(async (doc) => {
      const data = doc.data();
      const studentDoc = await db.collection('users').doc(data.student).get();
      const taskDoc = await db.collection('tasks').doc(data.task).get();
      
      return {
        _id: doc.id,
        ...data,
        student: studentDoc.exists ? { _id: studentDoc.id, ...studentDoc.data() } : null,
        task: taskDoc.exists ? { _id: taskDoc.id, ...taskDoc.data() } : null
      };
    }));
    
    res.json({ submissions });
  } catch (error) {
    console.error('Get all submissions error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

/**
 * GET /api/submissions/student/:studentId
 * Admin: View submissions for a specific student
 */
router.get('/student/:studentId', auth, adminOnly, async (req, res) => {
  try {
    const db = req.app.get('firestore');
    const submissionsQuery = await db.collection('submissions')
      .where('student', '==', req.params.studentId)
      .orderBy('submittedAt', 'desc')
      .get();
    
    const submissions = await Promise.all(submissionsQuery.docs.map(async (doc) => {
      const data = doc.data();
      const taskDoc = await db.collection('tasks').doc(data.task).get();
      return {
        _id: doc.id,
        ...data,
        task: taskDoc.exists ? { _id: taskDoc.id, ...taskDoc.data() } : null
      };
    }));
    
    res.json({ submissions });
  } catch (error) {
    console.error('Get student submissions error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
