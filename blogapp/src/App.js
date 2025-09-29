
import React from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Blog from './components/Blog';

function App() {
  // Static blog posts
  const posts = [
    { id: 1, title: 'Welcome to the Blog', content: 'This is the first post!', author: 'Admin' },
    { id: 2, title: 'IndiaNews', content: '12 Year girl started a new StartUp Company', author: 'IndiaNews' },
    { id: 3, title: 'ISRO', content: 'Chandrayaan 10 to be launching soon', author: 'Sivan' },
    { id: 4, title: 'LocalNews', content: 'Understanding lifecycle methods...', author: 'Priya' },
  ];

  return (
    <div className="App">
      <Header title="React BlogApp" />
      <section id="home">
        <Hero user="Guest" />
      </section>
      <section id="about" style={{padding: '2rem'}}>
        <h2>About</h2>
        <p>This is a simple blog app built with React.</p>
      </section>
      <section id="blog">
        <Blog posts={posts} />
      </section>
      <section id="contact" style={{padding: '3.5rem 2rem 2rem 2rem', marginTop: '2.5rem', minHeight: '200px'}}>
        <h2>Contact</h2>
        <p>Contact us at blog@example.com</p>
      </section>
      <Footer />
    </div>
  );
}

export default App;
