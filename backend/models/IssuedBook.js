const mongoose = require('mongoose');

const issuedBookSchema = new mongoose.Schema(
  {
    book: { type: mongoose.Schema.Types.ObjectId, ref: 'Book', required: true },
    student: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', required: true },
    studentId: { type: String, required: true, uppercase: true, trim: true },
    issuesDate: { type: Date, default: Date.now },
    returnDate: { type: Date, default: null },
    returnStatus: { type: Number, enum: [0, 1], default: 0 }, // 0 = Not Returned, 1 = Returned
    fine: { type: Number, default: null },
    remark: { type: String, default: 'NA', trim: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model('IssuedBook', issuedBookSchema);
