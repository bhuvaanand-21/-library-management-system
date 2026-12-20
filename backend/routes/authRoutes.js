const express = require('express');
const router = express.Router();
const Student = require('../models/Student');
const Counter = require('../models/Counter');
const { generateToken, protectStudent } = require('../middleware/auth');

// POST /api/auth/check-email
router.post('/check-email', async (req, res) => {
  try {
    const email = (req.body.emailId || req.body.email || '').trim().toLowerCase();
    if (!email) {
      return res.status(400).json({ available: false, message: 'Email is required' });
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.json({ available: false, message: 'error : You did not enter a valid email.' });
    }
    const exists = await Student.findOne({ emailId: email });
    if (exists) {
      return res.json({ available: false, message: 'Email already exists .' });
    }
    return res.json({ available: true, message: 'Email available for Registration .' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/auth/signup
router.post('/signup', async (req, res) => {
  try {
    const { fullName, mobileNumber, emailId, password } = req.body;
    if (!fullName || !mobileNumber || !emailId || !password) {
      return res.status(400).json({ message: 'All fields are required' });
    }
    const normalizedEmail = emailId.trim().toLowerCase();
    const existing = await Student.findOne({ emailId: normalizedEmail });
    if (existing) {
      return res.status(400).json({ message: 'Email already registered' });
    }

    const studentId = await Counter.getNextStudentId();
    const student = await Student.create({
      studentId,
      fullName: fullName.trim(),
      mobileNumber: mobileNumber.trim(),
      emailId: normalizedEmail,
      password,
      status: 1
    });

    res.status(201).json({
      message: `Your Registration successful and your student id is ${student.studentId}`,
      studentId: student.studentId,
      student: {
        _id: student._id,
        studentId: student.studentId,
        fullName: student.fullName,
        emailId: student.emailId,
        mobileNumber: student.mobileNumber,
        status: student.status
      }
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/auth/login
router.post('/login', async (req, res) => {
  try {
    const { emailId, password } = req.body;
    if (!emailId || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }
    const student = await Student.findOne({ emailId: emailId.trim().toLowerCase() });
    if (!student || !(await student.matchPassword(password))) {
      return res.status(401).json({ message: 'Invalid Details' });
    }
    if (student.status === 0) {
      return res.status(403).json({ message: 'Your Account Has been blocked .Please contact admin' });
    }

    res.json({
      token: generateToken(student._id, 'student'),
      user: {
        _id: student._id,
        studentId: student.studentId,
        fullName: student.fullName,
        emailId: student.emailId,
        mobileNumber: student.mobileNumber,
        status: student.status,
        role: 'student'
      }
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/auth/forgot-password
router.post('/forgot-password', async (req, res) => {
  try {
    const { emailId, mobileNumber, newPassword } = req.body;
    if (!emailId || !mobileNumber || !newPassword) {
      return res.status(400).json({ message: 'Email, mobile number, and new password are required' });
    }
    const student = await Student.findOne({
      emailId: emailId.trim().toLowerCase(),
      mobileNumber: mobileNumber.trim()
    });
    if (!student) {
      return res.status(404).json({ message: 'Email id or Mobile no is invalid' });
    }
    student.password = newPassword;
    await student.save();
    res.json({ message: 'Your Password successfully changed' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/auth/profile
router.get('/profile', protectStudent, async (req, res) => {
  res.json(req.student);
});

// PUT /api/auth/profile
router.put('/profile', protectStudent, async (req, res) => {
  try {
    const { fullName, mobileNumber } = req.body;
    const student = await Student.findById(req.student._id);
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }
    if (fullName) student.fullName = fullName.trim();
    if (mobileNumber) student.mobileNumber = mobileNumber.trim();
    await student.save();

    const updated = await Student.findById(student._id).select('-password');
    res.json({ message: 'Your profile has been updated', student: updated });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PUT /api/auth/change-password
router.put('/change-password', protectStudent, async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;
    if (!currentPassword || !newPassword) {
      return res.status(400).json({ message: 'Current and new passwords are required' });
    }
    const student = await Student.findById(req.student._id);
    if (!(await student.matchPassword(currentPassword))) {
      return res.status(400).json({ message: 'Your current password is wrong' });
    }
    student.password = newPassword;
    await student.save();
    res.json({ message: 'Your Password successfully changed' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
