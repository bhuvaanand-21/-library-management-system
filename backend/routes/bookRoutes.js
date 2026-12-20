const express = require('express');
const fs = require('fs');
const path = require('path');
const router = express.Router();
const Book = require('../models/Book');
const IssuedBook = require('../models/IssuedBook');
const { protectAdmin } = require('../middleware/auth');
const { uploadBookImage, uploadDir } = require('../middleware/upload');

/**
 * Attach issued/returned/available counts to a list of books.
 */
async function enrichBooksWithAvailability(books) {
  const counts = await IssuedBook.aggregate([
    {
      $group: {
        _id: '$book',
        issuedBooks: { $sum: 1 },
        returnedBooks: {
          $sum: { $cond: [{ $eq: ['$returnStatus', 1] }, 1, 0] }
        }
      }
    }
  ]);

  const countMap = new Map();
  for (const row of counts) {
    countMap.set(String(row._id), row);
  }

  return books.map((book) => {
    const obj = book.toObject();
    const stat = countMap.get(String(book._id)) || { issuedBooks: 0, returnedBooks: 0 };
    const activeIssued = stat.issuedBooks - stat.returnedBooks;
    const availableQty = Math.max(0, obj.bookQty - activeIssued);
    return {
      ...obj,
      issuedBooks: stat.issuedBooks,
      returnedBooks: stat.returnedBooks,
      availableQty
    };
  });
}

// POST /api/books/check-isbn
router.post('/check-isbn', protectAdmin, async (req, res) => {
  try {
    const isbn = (req.body.isbn || '').trim();
    if (!isbn) {
      return res.json({ available: false, message: 'ISBN is required' });
    }
    const exists = await Book.findOne({ isbnNumber: isbn });
    if (exists) {
      return res.json({ available: false, message: 'ISBN already exists with another book.' });
    }
    return res.json({ available: true, message: 'ISBN available.' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/books
router.get('/', async (req, res) => {
  try {
    const books = await Book.find()
      .populate('category', 'categoryName status')
      .populate('author', 'authorName')
      .sort({ createdAt: -1 });
    const enriched = await enrichBooksWithAvailability(books);
    res.json(enriched);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/books/:id
router.get('/:id', async (req, res) => {
  try {
    const book = await Book.findById(req.params.id)
      .populate('category', 'categoryName status')
      .populate('author', 'authorName');
    if (!book) return res.status(404).json({ message: 'Book not found' });
    const [enriched] = await enrichBooksWithAvailability([book]);
    res.json(enriched);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/books
router.post('/', protectAdmin, uploadBookImage.single('bookpic'), async (req, res) => {
  try {
    const { bookName, category, author, isbnNumber, bookPrice, bookQty } = req.body;
    if (!bookName || !category || !author || !isbnNumber || bookPrice === undefined || bookQty === undefined) {
      return res.status(400).json({ message: 'All book fields are required' });
    }
    if (!req.file) {
      return res.status(400).json({ message: 'Book picture is required' });
    }
    const existingIsbn = await Book.findOne({ isbnNumber: isbnNumber.trim() });
    if (existingIsbn) {
      fs.unlink(req.file.path, () => {});
      return res.status(400).json({ message: 'ISBN Number already exists' });
    }

    const book = await Book.create({
      bookName: bookName.trim(),
      category,
      author,
      isbnNumber: isbnNumber.trim(),
      bookPrice: Number(bookPrice),
      bookQty: Number(bookQty),
      bookImage: req.file.filename
    });
    res.status(201).json({ message: 'Book Listed successfully', book });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PUT /api/books/:id
router.put('/:id', protectAdmin, async (req, res) => {
  try {
    const { bookName, category, author, bookPrice, bookQty } = req.body;
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ message: 'Book not found' });

    if (bookName !== undefined) book.bookName = bookName.trim();
    if (category !== undefined) book.category = category;
    if (author !== undefined) book.author = author;
    if (bookPrice !== undefined) book.bookPrice = Number(bookPrice);
    if (bookQty !== undefined) book.bookQty = Number(bookQty);

    await book.save();
    res.json({ message: 'Book info updated successfully', book });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PUT /api/books/:id/image
router.put('/:id/image', protectAdmin, uploadBookImage.single('bookpic'), async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ message: 'Book not found' });
    if (!req.file) return res.status(400).json({ message: 'New book image is required' });

    const oldImagePath = path.join(uploadDir, book.bookImage);
    book.bookImage = req.file.filename;
    await book.save();

    if (fs.existsSync(oldImagePath)) {
      fs.unlink(oldImagePath, () => {});
    }
    res.json({ message: 'Book image updated successfully', book });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// DELETE /api/books/:id
router.delete('/:id', protectAdmin, async (req, res) => {
  try {
    const book = await Book.findByIdAndDelete(req.params.id);
    if (!book) return res.status(404).json({ message: 'Book not found' });
    res.json({ message: 'Book deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = { router, enrichBooksWithAvailability };
