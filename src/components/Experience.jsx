import React from 'react';
import { Box, Typography, Card, CardContent, Divider, List, ListItem, ListItemIcon, ListItemText, Icon } from '@mui/material';

const experienceList = [
  "Developed and maintained scalable frontend applications using React.js and Next.js",
  "Built responsive and user-friendly interfaces for GIS-based applications",
  "Designed and implemented UI components to enhance application interactivity",
  "Collaborated with product managers and developers to deliver user-focused solutions",
  "Created wireframes and prototypes using Figma for better design visualization",
  "Improved UI consistency and usability by identifying and resolving design issues",
  "Designed and developed responsive dashboards and web applications",
  "Worked on SAP-based Helpdesk UI systems and developed frontend for Helpdesk, Travel Desk, and Intranet",
  "Supported frontend development and technical documentation"
];

const Experience = () => {
  return (
    <Box sx={{ py: 8 }}>
      <Typography variant="h2" sx={{ mb: 6, fontWeight: 700 }}>
        Experience
      </Typography>
      
      <Card sx={{ p: { xs: 2, md: 4 } }}>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
          <Box sx={{ 
            bgcolor: 'primary.main', 
            borderRadius: '50%', 
            p: 1.5, 
            display: 'flex', 
            mr: 3,
            color: '#000'
          }}>
            <Icon fontSize="large">work_outline</Icon>
          </Box>
          <Box>
            <Typography variant="h4" sx={{ fontWeight: 600 }}>CSTechAI</Typography>
            <Typography variant="h6" color="primary.main">UI/UX Developer</Typography>
            <Typography variant="body2" color="text.secondary">Feb 2022 - Present | Nagpur, India</Typography>
          </Box>
        </Box>

        <Divider sx={{ my: 3, borderColor: 'rgba(255,255,255,0.1)' }} />
        
        <Box sx={{ ml: { xs: 0, md: 2 } }}>
          <Typography variant="h6" sx={{ mb: 2 }}>Roles & Responsibilities</Typography>
          <List>
            {experienceList.map((item, index) => (
              <ListItem key={index} sx={{ alignItems: 'flex-start', px: 0, py: 0.5 }}>
                <ListItemIcon sx={{ minWidth: 40, mt: 0.5, color: 'secondary.main' }}>
                  <Icon fontSize="small">check_circle_outline</Icon>
                </ListItemIcon>
                <ListItemText 
                  primary={item} 
                  primaryTypographyProps={{ color: 'text.secondary', fontSize: '1.05rem' }}
                />
              </ListItem>
            ))}
          </List>
        </Box>
      </Card>
    </Box>
  );
};

export default Experience;
