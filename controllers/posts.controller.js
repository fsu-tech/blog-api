const connection = require('../db/connection');

const getPosts = (req, res) => {

    const sql = `
        SELECT posts.*, autores.nombre, autores.email, autores.imagen
        FROM posts
        JOIN autores
        ON posts.autor_id = autores.id
    `;

    connection.query(sql, (err, results) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json(results);
    });
};

const createPost = (req, res) => {

    const { titulo, descripcion, categoria, autor_id } = req.body;

    const sql = `
        INSERT INTO posts
        (titulo, descripcion, categoria, autor_id)
        VALUES (?, ?, ?, ?)
    `;

    connection.query(
        sql,
        [titulo, descripcion, categoria, autor_id],
        (err, result) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.json({
                mensaje: 'Post creado correctamente',
                result
            });
        }
    );
};

module.exports = {
    getPosts,
    createPost
};
