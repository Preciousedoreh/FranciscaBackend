const router = require('express').Router();
const { protect } = require('../middleware/auth.middleware');
const {
  getBlogPosts,
  getBlogPost,
  getAllBlogPosts,
  createBlogPost,
  updateBlogPost,
  deleteBlogPost,
} = require('../controllers/blogpost.controller');

// Protected routes (admin) - must come before /:slug
router.get('/admin/all', protect, getAllBlogPosts);
router.post('/', protect, createBlogPost);
router.put('/:id', protect, updateBlogPost);
router.delete('/:id', protect, deleteBlogPost);

// Public routes
router.get('/', getBlogPosts);
router.get('/:slug', getBlogPost);

module.exports = router;
