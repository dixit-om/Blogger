import React, { useState } from 'react';
import { useMutation, gql } from '@apollo/client';
import './BlogForm.scss';

const ADD_POST = gql`
  mutation AddPost($title: String!, $content: String!) {
    addPost(title: $title, content: $content) {
      id
      title
      content
      createdAt
    }
  }
`;

const BlogForm = () => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [addPost, { error }] = useMutation(ADD_POST, {
    onCompleted: () => {
      setTitle('');
      setContent('');
      setIsSubmitting(false);
    },
    onError: () => {
      setIsSubmitting(false);
    },
    refetchQueries: ['GetPosts']
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!title.trim() || !content.trim()) {
      return;
    }

    setIsSubmitting(true);
    
    try {
      await addPost({
        variables: {
          title: title.trim(),
          content: content.trim()
        }
      });
    } catch (err) {
      console.error('Error adding post:', err);
    }
  };

  return (
    <div className="blog-form-container">
      <h2>✍️ Write a New Post</h2>
      <form className="blog-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="title">Title</label>
          <input
            id="title"
            type="text"
            placeholder="Enter your post title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            disabled={isSubmitting}
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="content">Content</label>
          <textarea
            id="content"
            placeholder="Write your blog post content here..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            required
            disabled={isSubmitting}
            rows={6}
          />
        </div>
        
        <button 
          type="submit" 
          className="submit-btn"
          disabled={isSubmitting || !title.trim() || !content.trim()}
        >
          {isSubmitting ? 'Publishing...' : '📤 Publish Post'}
        </button>
        
        {error && (
          <div className="error-message">
            ❌ Error: {error.message}
          </div>
        )}
      </form>
    </div>
  );
};

export default BlogForm; 