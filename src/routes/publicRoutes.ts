import express from 'express';
import { getPublishedPosts } from '../controllers/postController';
import { getCategories } from '../controllers/categoryController';


const router = express.Router();

router.get('/posts', getPublishedPosts);
router.get('/categories', getCategories);


export default router;