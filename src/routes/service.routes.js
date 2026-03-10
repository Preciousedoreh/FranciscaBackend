const router = require('express').Router();
const { protect } = require('../middleware/auth.middleware');
const {
  getServices,
  getService,
  createService,
  updateService,
  deleteService,
} = require('../controllers/service.controller');

router.get('/', getServices);
router.get('/:id', getService);
router.post('/', protect, createService);
router.put('/:id', protect, updateService);
router.delete('/:id', protect, deleteService);

module.exports = router;
