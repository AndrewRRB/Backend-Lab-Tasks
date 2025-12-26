const express = require('express');
const app = express();
const port = 3000;

// Middleware to parse JSON bodies
app.use(express.json());

// IN-MEMORY DATA STORE (This acts as your database)
let posts = []; 

// 1. Create a new post
app.post('/posts', (req, res) => {
    const { title, content } = req.body;
    
    // Simple validation
    if (!title || !content) {
        return res.status(400).json({ message: 'Title and Content are required' });
    }

    const newPost = {
        id: posts.length + 1, // Simple ID generation
        title,
        content,
        comments: [] // Initialize empty comments array
    };

    posts.push(newPost);
    res.status(201).json(newPost);
});

// 2. Get all posts
app.get('/posts', (req, res) => {
    res.json(posts);
});

// 3. Get specific post
app.get('/posts/:id', (req, res) => {
    const postId = parseInt(req.params.id);
    const post = posts.find(p => p.id === postId);

    if (!post) {
        return res.status(404).json({ message: 'Post not found' });
    }

    res.json(post);
});

// 4. Create a comment on a specific post
app.post('/posts/:id/comments', (req, res) => {
    const postId = parseInt(req.params.id);
    const { text } = req.body;
    
    const post = posts.find(p => p.id === postId);

    if (!post) {
        return res.status(404).json({ message: 'Post not found' });
    }

    const newComment = {
        id: post.comments.length + 1,
        text
    };

    post.comments.push(newComment);
    res.status(201).json(newComment);
});

// 5. Get all comments on a specific post
app.get('/posts/:id/comments', (req, res) => {
    const postId = parseInt(req.params.id);
    const post = posts.find(p => p.id === postId);

    if (!post) {
        return res.status(404).json({ message: 'Post not found' });
    }

    res.json(post.comments);
});

// Start the server
app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});