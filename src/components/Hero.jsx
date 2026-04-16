import React from 'react';
import { Box, Typography, Button, Stack, Icon } from '@mui/material';

const Hero = () => {
  return (
    <Box sx={{ minHeight: '90vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', py: 8 }}>
      <Typography variant="h1" sx={{ mb: 2, background: 'linear-gradient(45deg, #00E5FF, #B388FF)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
        Hi, I'm Rakshita Mahant
      </Typography>
      <Typography variant="h3" color="text.secondary" sx={{ mb: 4, fontWeight: 300 }}>
        Frontend UI/UX Developer
      </Typography>
      
      <Typography variant="body1" sx={{ maxWidth: '600px', mb: 6, fontSize: '1.2rem', color: 'text.secondary' }}>
        With 3+ years of experience building responsive and user-centric web applications. Skilled in React.js, JavaScript, HTML5, and CSS3, with a knack for translating design concepts into high-quality scalable interfaces.
      </Typography>

      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={3} sx={{ mb: 6 }}>
        <Button variant="contained" color="primary" size="large" startIcon={<Icon>download</Icon>}>
          Download Resume
        </Button>
        <Button variant="outlined" size="large" sx={{ borderColor: 'rgba(255, 255, 255, 0.2)', color: 'white', '&:hover': { borderColor: '#00E5FF', background: 'rgba(0, 229, 255, 0.05)' } }} startIcon={<Icon>contact_mail</Icon>}>
          Contact Me
        </Button>
      </Stack>

      <Stack direction="row" spacing={2}>
        <Button variant="text" sx={{ color: 'text.secondary', '&:hover': { color: '#00E5FF' }, minWidth: 0, p: 1 }}>
          <Icon fontSize="large">language</Icon>
        </Button>
        <Button variant="text" sx={{ color: 'text.secondary', '&:hover': { color: '#B388FF' }, minWidth: 0, p: 1 }}>
          <Icon fontSize="large">code</Icon>
        </Button>
      </Stack>
    </Box>
  );
};

export default Hero;
