const connection = require('../db/connection');

const getAutores = (req, res) => {

    const sql = 'SELECT * FROM autores';

    connection.query(sql, (err, results) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json(results);
    });
};

const createAutor = (req, res) => {

    const { nombre, email, imagen } = req.body;

    const sql = `
        INSERT INTO autores
        (nombre, email, imagen)
        VALUES (?, ?, ?)
    `;

    connection.query(
        sql,
        [nombre, email, imagen],
        (err, result) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.json({
                mensaje: 'Autor creado correctamente',
                result
            });
        }
    );
};

const getPostsByAutor = (req, res) => {

    const { id } = req.params;

    const sql = `
        SELECT posts.*, autores.nombre, autores.email
        FROM posts
        JOIN autores
        ON posts.autor_id = autores.id
        WHERE autores.id = ?
    `;

    connection.query(sql, [id], (err, results) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json(results);
    });
};

module.exports = {
    getAutores,
    createAutor,
    getPostsByAutor
};
