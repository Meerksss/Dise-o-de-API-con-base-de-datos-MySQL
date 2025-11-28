import { pool } from '../db.js';

// Obtenemos todos los autores
export async function getAllAuthors() {
  const [rows] = await pool.query('SELECT * FROM authors ORDER BY id DESC');
  return rows;
}

// Obtenemos un autor por ID
export async function getAuthorById(id) {
  const [rows] = await pool.query('SELECT * FROM authors WHERE id = ?', [id]);
  return rows[0] || null;
}

// Creamos un nuevo autor
export async function createAuthor({ name, email, image }) {
  const [result] = await pool.query(
    'INSERT INTO authors (name, email, image) VALUES (?, ?, ?)', [name, email, image || null]
  );
  return { id: result.insertId, name, email, image: image || null };
}
