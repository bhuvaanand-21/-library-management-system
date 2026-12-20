const mongoose = require('mongoose');

const categorySchema = new mongoose.Schema(
  {
    categoryName: { type: String, required: true, trim: true },
    status: { type: Number, enum: [0, 1], default: 1 } // 1 = Active, 0 = Inactive
  },
  { timestamps: true }
);

module.exports = mongoose.model('Category', categorySchema);
