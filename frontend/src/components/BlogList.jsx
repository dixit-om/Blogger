import React from 'react';
import { useQuery, gql } from '@apollo/client';
import './BlogList.scss';

const GET_POSTS = gql`
  query GetPosts {
    posts {
      id
      title
      content
      createdAt
    }
  }
`;

const BlogList = () => {
  const { loading, error, data } = useQuery(GET_POSTS, {
    pollInterval: 3000, 
    errorPolicy: 'all'
  });

  

 const formatDate = (dateString) => {
  if (!dateString) return 'Date unavailable';
  try {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) {
      return 'Invalid Date';
    }
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  } catch (error) {
    console.error('Error formatting date:', error);
    return 'Date unavailable';
  }
};

  if (loading) {
    return (
      <div className="blog-list-container">
        <h2>📚 Blog Posts</h2>
        <div className="loading-state">
          <div className="loading-spinner"></div>
          <p>Loading posts...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="blog-list-container">
        <h2>📚 Blog Posts</h2>
        <div className="error-state">
          <p>❌ Error loading posts: {error.message}</p>
          <button onClick={() => window.location.reload()}>
            🔄 Retry
          </button>
        </div>
      </div>
    );
  }

  const posts = data?.posts || [];

  return (
    <div className="blog-list-container">
      <h2>📚 Blog Posts ({posts.length})</h2>
      
      {posts.length === 0 ? (
        <div className="empty-state">
          <p>📝 No posts yet. Be the first to write something!</p>
        </div>
      ) : (
        <div className="blog-posts">
          {posts.map((post) => (
            <article key={post.id} className="blog-post">
              <header className="post-header">
                <h3 className="post-title">{post.title}</h3>
                {/*<time className="post-date">
                  📅 {formatDate(post.createdAt)}
                </time>*/}
              </header>
              
              <div className="post-content">
                {post.content.split('\n').map((paragraph, index) => (
                  <p key={index}>
                    {paragraph || '\u00A0'}
                  </p>
                ))}
              </div>
              
              <footer className="post-footer">
                <span className="post-id">ID: {post.id}</span>
              </footer>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};

export default BlogList; 