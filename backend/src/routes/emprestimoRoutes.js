const express = require('express');
const controller = require('../controllers/emprestimoController');
const { autenticar } = require('../middlewares/auth');

const router = express.Router();

router.use(autenticar);

router.get('/', controller.listar);
router.post('/', controller.criar);
router.put('/:id/devolver', controller.devolver);

module.exports = router;
