import { Router } from 'express';
import { addAuthor, listAuthors, readAuthor, listPostsByAuthor } from '../controllers/authors.controller.js';

const router = Router();

// Endpoint para listar todos los autores
router.get('/', listAuthors);

// Endpoint para obtener un autor por su ID
router.get('/:id', readAuthor);

// Endpoint para agregar un nuevo autor
router.post('/', addAuthor);

// Endpoint para listar los posts de un autor específico
router.get('/:id/posts', listPostsByAuthor);

export default router;
