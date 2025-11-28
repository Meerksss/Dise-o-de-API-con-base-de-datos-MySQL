import { createPost, getAllPosts, getPostById } from '../models/posts.model.js';

// Listamos todos los posts
export async function listPosts(_req, res, next) {
  try {
    const posts = await getAllPosts();
    res.json(posts);
  } 
  catch (e) 
  { 
    next(e); 
  }
}

// Leemos un post por su ID
export async function readPost(req, res, next) {
  try 
  {
    const post = await getPostById(req.params.id);
    if (!post) return res.status(404).json({ message: 'Error 404: post not found' });
    res.json(post);
  } 
  catch (e) 
  { 
    next(e); 
  }
}

// Añadimos un nuevo post
export async function addPost(req, res, next) {
  try 
  {
    const { title, description, category, author_id } = req.body;
    if (!title || !description) {
      return res.status(400).json({ message: 'Attention: title and description are required' });
    }
    const created = await createPost({ title, description, category, author_id });
    res.status(201).json(created);
  } 
  catch (e) 
  { 
    next(e); 
  }
}
