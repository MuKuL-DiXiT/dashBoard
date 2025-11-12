const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const controller = require('../controllers/itemController');

router.use(auth);
router.post('/', controller.createItem);
router.get('/', controller.listItems);
router.get('/:id', controller.getItem);
router.put('/:id', controller.updateItem);
router.delete('/:id', controller.deleteItem);

module.exports = router;
