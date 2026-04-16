import React from 'react';
import { ThemeProvider, CssBaseline, Container, Box } from '@mui/material';
import theme from './theme';
import Hero from './components/Hero';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ overflowX: 'hidden' }}>
        <Container maxWidth="lg">
          <Hero />
          <Experience />
          <Skills />
          <Projects />
          <Contact />
        </Container>
      </Box>
    </ThemeProvider>
  );
}

export default App;
