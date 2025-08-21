import { Request, Response } from 'express';
import Post from '../models/Post';
import sanitizeHtml from 'sanitize-html';

export const getPosts = async (req: Request, res: Response) => {
  const posts = await Post.find({}).populate('author', 'username name bio').populate('categories');
  res.json(posts);
};

export const getPostById = async (req: Request, res: Response) => {
  const post = await Post.findById(req.params.id).populate('author', 'username name bio').populate('categories');

  if (post) {
    res.json(post);
  } else {
    res.status(404).json({ message: 'Post not found' });
  }
};

export const createPost = async (req: Request, res: Response) => {
  const { title, content, categories, status } = req.body;

  const sanitizedContent = sanitizeHtml(content);

  const post = new Post({
    title,
    content: sanitizedContent,
    author: (req as any).admin._id,
    categories,
    status,
  });

  const createdPost = await post.save();
  res.status(201).json(createdPost);
};

export const updatePost = async (req: Request, res: Response) => {
  const { title, content, categories, status } = req.body;

  const post = await Post.findById(req.params.id);

  if (post) {
    post.title = title;
    post.content = sanitizeHtml(content);
    post.categories = categories;
    post.status = status;

    const updatedPost = await post.save();
    res.json(updatedPost);
  } else {
    res.status(404).json({ message: 'Post not found' });
  }
};

export const deletePost = async (req: Request, res: Response) => {
  const post = await Post.findById(req.params.id);

  if (post) {
    await post.deleteOne();
    res.json({ message: 'Post removed' });
  } else {
    res.status(404).json({ message: 'Post not found' });
  }
};

export const getPublishedPosts = async (req: Request, res: Response) => {
    const posts = await Post.find({ status: 'published' }).populate('author', 'username').populate('categories');
    res.json(posts);
}