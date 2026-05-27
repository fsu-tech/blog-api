CREATE DATABASE IF NOT EXISTS blog_db;
USE blog_db;

CREATE TABLE autores (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL,
    imagen VARCHAR(255)
);

CREATE TABLE posts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    titulo VARCHAR(255) NOT NULL,
    descripcion TEXT,
    fecha_creacion DATETIME DEFAULT CURRENT_TIMESTAMP,
    categoria VARCHAR(100),
    autor_id INT,
    FOREIGN KEY (autor_id) REFERENCES autores(id)
);

INSERT INTO autores (nombre, email, imagen)
VALUES
('Fran', 'fran@gmail.com', 'fran.jpg'),
('Ana', 'ana@gmail.com', 'ana.jpg');

INSERT INTO posts (titulo, descripcion, categoria, autor_id)
VALUES
('Primer Post', 'Contenido del primer post', 'Tecnología', 1),
('Segundo Post', 'Contenido del segundo post', 'Programación', 2);
