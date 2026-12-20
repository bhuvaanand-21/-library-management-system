const express = require('express');
const router = express.Router();
const Admin = require('../models/Admin');
const { generateToken, protectAdmin } = require('../middleware/auth');

// POST /api/admin/login
router.post('/login', async (req, res) => {
  try {
    const { userName, password } = req.body;
    if (!userName || !password) {
      return res.status(400).json({ message: 'Username and password are required' });
    }
    const admin = await Admin.findOne({ userName: userName.trim() });
    if (!admin || !(await admin.matchPassword(password))) {
      return res.status(401).json({ message: 'Invalid Details' });
    }
    res.json({
      token: generateToken(admin._id, 'admin'),
      user: {
        _id: admin._id,
        fullName: admin.fullName,
        adminEmail: admin.adminEmail,
        userName: admin.userName,
        role: 'admin'
      }
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/admin/me
router.get('/me', protectAdmin, async (req, res) => {
  res.json(req.admin);
});

// PUT /api/admin/change-password
router.put('/change-password', protectAdmin, async (req, res) => {
  try {
    const { currentPassword, newPassword, newUserName } = req.body;
    if (!currentPassword) {
      return res.status(400).json({ message: 'Current password is required' });
    }
    const trimmedUserName = newUserName ? newUserName.trim() : '';
    if (!newPassword && !trimmedUserName) {
      return res.status(400).json({ message: 'Please enter a new username or new password' });
    }

    const admin = await Admin.findById(req.admin._id);
    if (!(await admin.matchPassword(currentPassword))) {
      return res.status(400).json({ message: 'Your current password is wrong' });
    }

    if (trimmedUserName && trimmedUserName !== admin.userName) {
      const exists = await Admin.findOne({ userName: trimmedUserName, _id: { $ne: admin._id } });
      if (exists) {
        return res.status(400).json({ message: 'Username already taken' });
      }
      admin.userName = trimmedUserName;
    }

    if (newPassword) {
      admin.password = newPassword;
    }

    await admin.save();
    res.json({
      message: trimmedUserName ? 'Admin username / password successfully updated' : 'Your Password successfully changed',
      user: {
        _id: admin._id,
        fullName: admin.fullName,
        adminEmail: admin.adminEmail,
        userName: admin.userName,
        role: 'admin'
      }
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
