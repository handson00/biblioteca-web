require('dotenv').config({ quiet: true });
const express = require('express');
const cors = require('cors');
const { sequelize } = require('./models');
const authRoutes = require('./routes/authRoutes');
const categoriaRoutes = require('./routes/categoriaRoutes');
const autorRoutes = require('./routes/autorRoutes');
const livroRoutes = require('./routes/livroRoutes');
const emprestimoRoutes = require('./routes/emprestimoRoutes');
const erros = require('./middlewares/erros');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/auth', authRoutes);
app.use('/categorias', categoriaRoutes);
app.use('/autores', autorRoutes);
app.use('/livros', livroRoutes);
app.use('/emprestimos', emprestimoRoutes);

app.use((req, res) => {
  res.status(404).json({ erro: 'Rota não encontrada' });
});
app.use(erros);

async function iniciar() {
  await sequelize.authenticate();
  app.listen(process.env.PORT, () => {
    console.log('API rodando em http://localhost:' + process.env.PORT);
  });
}

iniciar().catch((erro) => {
  console.log('Não foi possível conectar no banco:', erro.message);
  process.exit(1);
});
