import React from 'react';
import './css/Blog.css';

const Blog = ({ posts }) => {
		return (
			<section className="blog">
				<h2>Blog Posts</h2>
				{posts.length === 0 ? (
					<p>No posts yet.</p>
				) : (
					posts.map(post => (
						<div className="post" key={post.id}>
							<h3>{post.title}</h3>
							<p>{post.content}</p>
							<span className="author">By {post.author}</span>
						</div>
					))
				)}
			</section>
		);
};

export default Blog;
