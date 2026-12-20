const mongoose = require('mongoose');

const counterSchema = new mongoose.Schema({
  _id: { type: String, required: true },
  seq: { type: Number, default: 0 }
});

/**
 * Atomically generate the next Student ID (e.g., SID014).
 */
counterSchema.statics.getNextStudentId = async function () {
  const counter = await this.findByIdAndUpdate(
    'studentid',
    { $inc: { seq: 1 } },
    { new: true, upsert: true }
  );
  return `SID${String(counter.seq).padStart(3, '0')}`;
};

module.exports = mongoose.model('Counter', counterSchema);
