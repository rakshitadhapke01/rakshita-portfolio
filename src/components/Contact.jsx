import React from 'react';
import { Box, Typography, Grid, Card, CardContent, Divider, Link, Icon } from '@mui/material';

const Contact = () => {
  return (
    <Box sx={{ py: 8, pb: 12 }}>
      <Grid container spacing={6}>
        {/* Education Section */}
        <Grid item xs={12} md={6}>
          <Typography variant="h3" sx={{ mb: 4, fontWeight: 700 }}>
            Education
          </Typography>
          <Card sx={{ height: '100%' }}>
            <CardContent sx={{ p: 4, display: 'flex', alignItems: 'flex-start' }}>
              <Box sx={{ bgcolor: 'secondary.main', color: '#000', borderRadius: '50%', p: 1.5, mr: 3 }}>
                <Icon fontSize="large">school</Icon>
              </Box>
              <Box>
                <Typography variant="h5" sx={{ fontWeight: 600, mb: 1 }}>
                  BE (Information Technology)
                </Typography>
                <Typography variant="body1" sx={{ color: 'text.secondary', mb: 1 }}>
                  Yeshwantrao Chavan College of Engineering, Nagpur
                </Typography>
                <Typography variant="subtitle2" color="primary.main">
                  Graduated in 2022
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Contact Info */}
        <Grid item xs={12} md={6}>
          <Typography variant="h3" sx={{ mb: 4, fontWeight: 700 }}>
            Contact & Profile
          </Typography>
          <Card sx={{ height: '100%' }}>
            <CardContent sx={{ p: 4 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                <Icon color="primary" sx={{ mr: 2 }}>email</Icon>
                <Link href="mailto:rakshitadhapke01@gmail.com" color="inherit" underline="hover">
                  <Typography variant="body1">rakshitadhapke01@gmail.com</Typography>
                </Link>
              </Box>
              
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                <Icon color="primary" sx={{ mr: 2 }}>phone</Icon>
                <Typography variant="body1">+91 9764953470</Typography>
              </Box>
              
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                <Icon color="primary" sx={{ mr: 2 }}>location_on</Icon>
                <Typography variant="body1">Nagpur, Maharashtra, India</Typography>
              </Box>

              <Divider sx={{ my: 3, borderColor: 'rgba(255,255,255,0.1)' }} />
              
              <Typography variant="body2" color="text.secondary">
                Fluent in English, Hindi, and Marathi. Married. DOB: 23rd September 1999.
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
      <Box sx={{ mt: 8, textAlign: 'center' }}>
         <Typography variant="body2" color="text.secondary">
           © {new Date().getFullYear()} Rakshita Mahant. All rights reserved.
         </Typography>
      </Box>
    </Box>
  );
};

export default Contact;
