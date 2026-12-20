const express = require('express');
const router = express.Router();
const Student = require('../models/Student');
const { protectAdmin } = require('../middleware/auth');

// GET /api/students (Admin: list all registered students)
router.get('/', protectAdmin, async (req, res) => {
  try {
    const students = await Student.find().select('-password').sort({ createdAt: 1 });
    res.json(students);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PUT /api/students/:id/status (Admin: block or activate student)
router.put('/:id/status', protectAdmin, async (req, res) => {
  try {
    const { status } = req.body;
    const student = await Student.findById(req.params.id).select('-password');
    if (!student) return res.status(404).json({ message: 'Student not found' });

    student.status = status !== undefined ? Number(status) : student.status === 1 ? 0 : 1;
    await student.save();
    res.json({
      message: student.status === 1 ? 'Student activated' : 'Student blocked',
      student
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
