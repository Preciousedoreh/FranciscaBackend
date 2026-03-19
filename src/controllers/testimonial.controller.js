const Testimonial = require('../models/testimonial.model');

function getEffectiveStatus(testimonial) {
  if (testimonial.status) {
    return testimonial.status;
  }

  return testimonial.published ? 'published' : 'pending';
}

const getTestimonials = async (req, res) => {
  try {
    const { featured, published } = req.query;
    const filter = req.user ? {} : { $or: [{ status: 'published' }, { status: { $exists: false }, published: true }] };

    if (typeof published !== 'undefined') {
      filter.published = published === 'true';
    }

    if (featured) filter.featured = featured === 'true';

    const testimonials = await Testimonial.find(filter).sort({ createdAt: -1 });
    res.json(testimonials);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getTestimonial = async (req, res) => {
  try {
    const testimonial = await Testimonial.findById(req.params.id);
    if (!testimonial) return res.status(404).json({ message: 'Testimonial not found' });
    if (getEffectiveStatus(testimonial) !== 'published' && !req.user) {
      return res.status(404).json({ message: 'Testimonial not found' });
    }
    res.json(testimonial);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createTestimonial = async (req, res) => {
  try {
    const input = { ...req.body };
    const status = input.status || (input.published ? 'published' : 'pending');
    input.status = status;
    input.published = status === 'published';

    const testimonial = await Testimonial.create(input);
    res.status(201).json(testimonial);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const createPublicTestimonial = async (req, res) => {
  try {
    const imageUrl = req.file
      ? `${req.protocol}://${req.get('host')}/uploads/${req.file.filename}`
      : '';
    const parsedRating = Number(req.body.rating);
    const rating =
      Number.isFinite(parsedRating) && parsedRating >= 0 && parsedRating <= 5
        ? parsedRating
        : 5;

    const testimonial = await Testimonial.create({
      clientName: req.body.clientName || req.body.name,
      clientTitle: req.body.clientTitle || req.body.title || '',
      clientCompany: req.body.clientCompany || req.body.company || '',
      clientImage: imageUrl,
      quote: req.body.quote,
      rating,
      featured: false,
      status: 'pending',
      published: false,
    });

    res.status(201).json(testimonial);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const updateTestimonial = async (req, res) => {
  try {
    const input = { ...req.body };

    if (input.status) {
      input.published = input.status === 'published';
    } else if (typeof input.published !== 'undefined') {
      input.status = input.published ? 'published' : 'declined';
    }

    const testimonial = await Testimonial.findByIdAndUpdate(req.params.id, input, { new: true, runValidators: true });
    if (!testimonial) return res.status(404).json({ message: 'Testimonial not found' });
    res.json(testimonial);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const deleteTestimonial = async (req, res) => {
  try {
    const testimonial = await Testimonial.findByIdAndDelete(req.params.id);
    if (!testimonial) return res.status(404).json({ message: 'Testimonial not found' });
    res.json({ message: 'Testimonial deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getTestimonials,
  getTestimonial,
  createTestimonial,
  createPublicTestimonial,
  updateTestimonial,
  deleteTestimonial,
};
