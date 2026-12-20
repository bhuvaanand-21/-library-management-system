const express = require('express');
const router = express.Router();
const Book = require('../models/Book');
const Student = require('../models/Student');
const IssuedBook = require('../models/IssuedBook');
const { protectAdmin, protectStudent } = require('../middleware/auth');
const { enrichBooksWithAvailability } = require('./bookRoutes');

// GET /api/issues/lookup-student/:studentId (Admin live lookup)
router.get('/lookup-student/:studentId', protectAdmin, async (req, res) => {
  try {
    const sid = req.params.studentId.trim().toUpperCase();
    const student = await Student.findOne({ studentId: sid }).select('-password');
    if (!student) {
      return res.status(404).json({ message: 'Invalid Student Id. Please Enter Valid Student id.' });
    }
    res.json(student);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/issues/lookup-book?query=... (Admin live lookup by ISBN or BookName)
router.get('/lookup-book', protectAdmin, async (req, res) => {
  try {
    const q = (req.query.query || '').trim();
    if (!q) return res.json([]);

    const escaped = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const books = await Book.find({
      $or: [{ isbnNumber: q }, { bookName: { $regex: escaped, $options: 'i' } }]
    })
      .populate('category', 'categoryName')
      .populate('author', 'authorName');

    const enriched = await enrichBooksWithAvailability(books);
    res.json(enriched);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/issues (Admin issue a new book)
router.post('/', protectAdmin, async (req, res) => {
  try {
    const { studentId, bookId, remark } = req.body;
    if (!studentId || !bookId) {
      return res.status(400).json({ message: 'Student ID and Book selection are required' });
    }

    const sid = studentId.trim().toUpperCase();
    const student = await Student.findOne({ studentId: sid });
    if (!student) {
      return res.status(404).json({ message: 'Invalid Student ID' });
    }
    if (student.status === 0) {
      return res.status(400).json({ message: 'Student ID is Blocked' });
    }

    const book = await Book.findById(bookId);
    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }

    const [enriched] = await enrichBooksWithAvailability([book]);
    if (enriched.availableQty <= 0) {
      return res.status(400).json({ message: 'Book Not available' });
    }

    const issued = await IssuedBook.create({
      book: book._id,
      student: student._id,
      studentId: student.studentId,
      remark: remark && remark.trim() ? remark.trim() : 'NA',
      returnStatus: 0
    });

    book.isIssued = 1;
    await book.save();

    res.status(201).json({ message: 'Book issued successfully', issued });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/issues/my (Student's own issued books)
router.get('/my', protectStudent, async (req, res) => {
  try {
    const issues = await IssuedBook.find({ studentId: req.student.studentId })
      .populate('book', 'bookName isbnNumber bookImage')
      .sort({ _id: -1 });
    res.json(issues);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/issues/student/:studentId (Admin view specific student history)
router.get('/student/:studentId', protectAdmin, async (req, res) => {
  try {
    const sid = req.params.studentId.trim().toUpperCase();
    const issues = await IssuedBook.find({ studentId: sid })
      .populate('student', 'studentId fullName emailId mobileNumber')
      .populate('book', 'bookName isbnNumber bookImage')
      .sort({ _id: -1 });
    res.json(issues);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/issues (Admin manage all issued books)
router.get('/', protectAdmin, async (req, res) => {
  try {
    const issues = await IssuedBook.find()
      .populate('student', 'studentId fullName emailId mobileNumber')
      .populate('book', 'bookName isbnNumber bookImage')
      .sort({ _id: -1 });
    res.json(issues);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/issues/:id (Admin single issued book details)
router.get('/:id', protectAdmin, async (req, res) => {
  try {
    const issue = await IssuedBook.findById(req.params.id)
      .populate('student', 'studentId fullName emailId mobileNumber')
      .populate('book', 'bookName isbnNumber bookImage');
    if (!issue) return res.status(404).json({ message: 'Issued record not found' });
    res.json(issue);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PUT /api/issues/:id/return (Admin return book and set fine)
router.put('/:id/return', protectAdmin, async (req, res) => {
  try {
    const issue = await IssuedBook.findById(req.params.id);
    if (!issue) return res.status(404).json({ message: 'Issued record not found' });
    if (issue.returnStatus === 1) {
      return res.status(400).json({ message: 'Book is already returned' });
    }

    const fineVal = req.body.fine !== undefined && req.body.fine !== '' ? Number(req.body.fine) : 0;
    if (Number.isNaN(fineVal) || fineVal < 0) {
      return res.status(400).json({ message: 'Fine must be a valid non-negative number' });
    }

    issue.fine = fineVal;
    issue.returnStatus = 1;
    issue.returnDate = new Date();
    await issue.save();

    const remainingActive = await IssuedBook.countDocuments({
      book: issue.book,
      returnStatus: { $ne: 1 }
    });
    if (remainingActive === 0) {
      await Book.findByIdAndUpdate(issue.book, { isIssued: 0 });
    }

    res.json({ message: 'Book Returned successfully', issue });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
