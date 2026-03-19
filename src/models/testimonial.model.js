const mongoose = require('mongoose');

const testimonialSchema = new mongoose.Schema(
  {
    clientName: { type: String, required: true },
    clientTitle: { type: String, default: '' },
    clientCompany: { type: String, default: '' },
    clientImage: { type: String, default: '' },
    quote: { type: String, required: true },
    rating: { type: Number, min: 0, max: 5, default: 5 },
    featured: { type: Boolean, default: false },
    status: {
      type: String,
      enum: ['pending', 'published', 'declined'],
      default: 'pending',
    },
    published: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Testimonial', testimonialSchema);
