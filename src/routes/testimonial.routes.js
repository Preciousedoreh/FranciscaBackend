const router = require('express').Router();
const { protect } = require('../middleware/auth.middleware');
const {
  getTestimonials,
  getTestimonial,
  createTestimonial,
  updateTestimonial,
  deleteTestimonial,
} = require('../controllers/testimonial.controller');

router.get('/', getTestimonials);
router.get('/:id', getTestimonial);
router.post('/', protect, createTestimonial);
router.put('/:id', protect, updateTestimonial);
router.delete('/:id', protect, deleteTestimonial);

module.exports = router;
