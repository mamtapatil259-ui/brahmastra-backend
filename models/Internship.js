const mongoose = require('mongoose');

const InternshipSchema = new mongoose.Schema({
  title: { type: String, required: true },
  company: { type: String, required: true },
  duration: { type: String, required: true },
  stipend: { type: String, required: true },
  description: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Internship', InternshipSchema);