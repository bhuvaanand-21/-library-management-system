const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema(
  {
    bookName: { type: String, required: true, trim: true },
    category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true },
    author: { type: mongoose.Schema.Types.ObjectId, ref: 'Author', required: true },
    isbnNumber: { type: String, required: true, unique: true, trim: true },
    bookPrice: { type: Number, required: true, min: 0 },
    bookImage: { type: String, required: true, trim: true },
    isIssued: { type: Number, default: 0 },
    bookQty: { type: Number, required: true, min: 0, default: 1 }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Book', bookSchema);
