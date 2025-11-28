import { pool } from '../db.js';

// Creamos constante con la consulta SQL para reutilizarla
const postSelectJoin =
  `SELECT p.*, a.id
  AS author_id, a.name
  AS author_name, a.email
  AS author_email, a.image
  AS author_image
  FROM posts p
  LEFT JOIN authors a
  ON a.id = p.author_id`
  ;

// Obtenemos todos los posts
export async function getAllPosts() 
{
  const [rows] = await pool.query(`${postSelectJoin} ORDER BY p.id DESC`);

  return rows.map(mapPostWithAuthor);
}

// Obtenemos un post por ID
export async function getPostById(id) 
{
  const [rows] = await pool.query(`${postSelectJoin} WHERE p.id = ?`, [id]);

  return rows[0] ? mapPostWithAuthor(rows[0]) : null;
}

// Creamos un post nuevo
export async function createPost({ title, description, category, author_id }) 
{
  const [result] = await pool.query(
    `INSERT INTO posts (title, description, category, author_id)
    VALUES (?, ?, ?, ?)`, [title, description, category || null, author_id || null]
  );

  return await getPostById(result.insertId);
}

// Obtenemos todos los posts de un autor específico por su ID
export async function getPostsByAuthorId(authorId) 
{
  const [rows] = await pool.query(`${postSelectJoin}
    WHERE p.author_id = ?
    ORDER BY p.id DESC`, [authorId]);

  return rows.map(mapPostWithAuthor);
}

// Función auxiliar para mapear la información del autor dentro del post
function mapPostWithAuthor(row) {
  const { author_id, author_name, author_email, author_image, ...post } = row;

  return {
    ...post,
    author: author_id ? 
    {
      id: author_id,
      name: author_name,
      email: author_email,
      image: author_image
    } : null
  };
}
