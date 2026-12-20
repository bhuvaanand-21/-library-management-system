const express = require('express');
const router = express.Router();
const Book = require('../models/Book');
const IssuedBook = require('../models/IssuedBook');
const Student = require('../models/Student');
const Author = require('../models/Author');
const Category = require('../models/Category');
const { protectAdmin, protectStudent } = require('../middleware/auth');

// GET /api/dashboard/admin
router.get('/admin', protectAdmin, async (req, res) => {
  try {
    const [booksListed, booksNotReturned, registeredUsers, authorsListed, listedCategories] =
      await Promise.all([
        Book.countDocuments(),
        IssuedBook.countDocuments({ returnStatus: { $ne: 1 } }),
        Student.countDocuments(),
        Author.countDocuments(),
        Category.countDocuments()
      ]);

    res.json({
      booksListed,
      booksNotReturned,
      registeredUsers,
      authorsListed,
      listedCategories
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/dashboard/student
router.get('/student', protectStudent, async (req, res) => {
  try {
    const sid = req.student.studentId;
    const [booksListed, booksNotReturned, totalIssuedBooks] = await Promise.all([
      Book.countDocuments(),
      IssuedBook.countDocuments({ studentId: sid, returnStatus: { $ne: 1 } }),
      IssuedBook.countDocuments({ studentId: sid })
    ]);

    res.json({
      booksListed,
      booksNotReturned,
      totalIssuedBooks
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
