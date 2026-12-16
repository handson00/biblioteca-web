const express = require('express');
const controller = require('../controllers/authController');
const { autenticar } = require('../middlewares/auth');

const router = express.Router();

router.post('/cadastro', controller.cadastrar);
router.post('/login', controller.login);
router.post('/logout', autenticar, controller.logout);
router.get('/eu', autenticar, controller.eu);

module.exports = router;
