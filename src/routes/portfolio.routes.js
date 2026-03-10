const router = require('express').Router();
const { protect } = require('../middleware/auth.middleware');
const {
  getPortfolioItems,
  getPortfolioItem,
  createPortfolioItem,
  updatePortfolioItem,
  deletePortfolioItem,
} = require('../controllers/portfolio.controller');

router.get('/', getPortfolioItems);
router.get('/:id', getPortfolioItem);
router.post('/', protect, createPortfolioItem);
router.put('/:id', protect, updatePortfolioItem);
router.delete('/:id', protect, deletePortfolioItem);

module.exports = router;
