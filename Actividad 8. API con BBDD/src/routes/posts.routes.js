import { Router } from 'express';
import { addPost, listPosts, readPost } from '../controllers/posts.controller.js';

const router = Router();

// Endpoint para listar todos los posts
router.get('/', listPosts);

// Endpoint para obtener un post por su ID
router.get('/:id', readPost);

// Endpoint para agregar un nuevo post
router.post('/', addPost);

export default router;
