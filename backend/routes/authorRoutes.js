const express = require('express');
const router = express.Router();
const Author = require('../models/Author');
const { protectAdmin } = require('../middleware/auth');

// GET /api/authors
router.get('/', async (req, res) => {
  try {
    const authors = await Author.find().sort({ createdAt: -1 });
    res.json(authors);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/authors/:id
router.get('/:id', protectAdmin, async (req, res) => {
  try {
    const author = await Author.findById(req.params.id);
    if (!author) return res.status(404).json({ message: 'Author not found' });
    res.json(author);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/authors
router.post('/', protectAdmin, async (req, res) => {
  try {
    const { authorName } = req.body;
    if (!authorName || !authorName.trim()) {
      return res.status(400).json({ message: 'Author name is required' });
    }
    const author = await Author.create({ authorName: authorName.trim() });
    res.status(201).json({ message: 'Author listed successfully', author });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PUT /api/authors/:id
router.put('/:id', protectAdmin, async (req, res) => {
  try {
    const { authorName } = req.body;
    const author = await Author.findById(req.params.id);
    if (!author) return res.status(404).json({ message: 'Author not found' });
    if (authorName !== undefined) author.authorName = authorName.trim();
    await author.save();
    res.json({ message: 'Author info updated successfully', author });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// DELETE /api/authors/:id
router.delete('/:id', protectAdmin, async (req, res) => {
  try {
    const author = await Author.findByIdAndDelete(req.params.id);
    if (!author) return res.status(404).json({ message: 'Author not found' });
    res.json({ message: 'Author deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
