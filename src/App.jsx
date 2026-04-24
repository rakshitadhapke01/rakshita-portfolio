import React from 'react';
import { Container } from 'react-bootstrap';
import Hero from './components/Hero';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';

function App() {
  return (
    <div style={{ overflowX: 'hidden' }}>
      <Container className="px-3 px-md-4">
        <Hero />
        
        <div className="my-5 py-5">
          <Skills />
        </div>

        <div className="my-5 py-5">
          <Experience />
        </div>

        <div className="my-5 py-5">
          <Projects />
        </div>

        <div className="my-5 py-5">
          <Contact />
        </div>
      </Container>
    </div>
  );
}

export default App;
