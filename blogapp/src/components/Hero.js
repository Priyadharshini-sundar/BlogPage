import React from 'react';
import './css/Hero.css';

const Hero = ({ user = "Guest" }) => {
	return (
		<section className="hero">
			<h2>Welcome, {user}!</h2>
			<p>Discover amazing articles and share your thoughts on our blog platform.</p>
		</section>
	);
};

export default Hero;
