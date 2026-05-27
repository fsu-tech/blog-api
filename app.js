require('dotenv').config();

const express = require('express');
const cors = require('cors');

const postsRoutes = require('./routes/posts.routes');
const autoresRoutes = require('./routes/autores.routes');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/posts', postsRoutes);
app.use('/api/autores', autoresRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Servidor iniciado en puerto ${PORT}`);
});
