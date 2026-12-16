const express = require('express');
const controller = require('../controllers/categoriaController');
const { autenticar, soAdmin } = require('../middlewares/auth');

const router = express.Router();

router.use(autenticar);

router.get('/', controller.listar);
router.get('/:id', controller.buscar);
router.post('/', soAdmin, controller.criar);
router.put('/:id', soAdmin, controller.atualizar);
router.delete('/:id', soAdmin, controller.excluir);

module.exports = router;
