const router = require('express').Router();
const { protect } = require('../middleware/auth.middleware');
const {
  getFAQs,
  getFAQ,
  createFAQ,
  updateFAQ,
  deleteFAQ,
} = require('../controllers/faq.controller');

router.get('/', getFAQs);
router.get('/:id', getFAQ);
router.post('/', protect, createFAQ);
router.put('/:id', protect, updateFAQ);
router.delete('/:id', protect, deleteFAQ);

module.exports = router;
