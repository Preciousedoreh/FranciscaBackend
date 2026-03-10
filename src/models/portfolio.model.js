const mongoose = require('mongoose');

const portfolioSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    category: {
      type: String,
      required: true,
      enum: ['ghostwriting', 'editing', 'copywriting', 'content-strategy', 'book-writing', 'blog-writing'],
    },
    thumbnail: { type: String, default: '' },
    contentPreview: { type: String, default: '' },
    pdfUrl: { type: String, default: '' },
    featured: { type: Boolean, default: false },
    published: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Portfolio', portfolioSchema);
