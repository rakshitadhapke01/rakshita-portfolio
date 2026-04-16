import React from 'react';
import { Box, Typography, Grid, Card, CardContent, Chip, Icon } from '@mui/material';

const skillCategories = [
  {
    title: "Frontend Development",
    icon: <Icon sx={{ fontSize: 40, color: '#00E5FF', mb: 2 }}>code</Icon>,
    skills: ["React.js", "Next.js", "JavaScript (ES6+)", "HTML5", "CSS3", "Bootstrap", "Material UI"]
  },
  {
    title: "UI/UX Design",
    icon: <Icon sx={{ fontSize: 40, color: '#B388FF', mb: 2 }}>color_lens</Icon>,
    skills: ["Figma", "Wireframing", "Prototyping", "Responsive Design", "User-Centered Design"]
  },
  {
    title: "Tools & Technologies",
    icon: <Icon sx={{ fontSize: 40, color: '#00E5FF', mb: 2 }}>build</Icon>,
    skills: ["Git", "Version Control", "Experience Builder", "Web App Builder"]
  },
  {
    title: "Concepts & Methodologies",
    icon: <Icon sx={{ fontSize: 40, color: '#B388FF', mb: 2 }}>lightbulb</Icon>,
    skills: ["Agile Development", "Cross-Browser Compatibility", "Performance Optimization", "Component-Based Architecture", "Problem Solving"]
  }
];

const Skills = () => {
  return (
    <Box sx={{ py: 8 }}>
      <Typography variant="h2" sx={{ mb: 6, fontWeight: 700 }}>
        Technical Expertise
      </Typography>

      <Grid container spacing={4}>
        {skillCategories.map((category, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
              <CardContent sx={{ flexGrow: 1, textAlign: 'center', p: 3 }}>
                {category.icon}
                <Typography variant="h5" sx={{ mb: 3, fontWeight: 600 }}>
                  {category.title}
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, justifyContent: 'center' }}>
                  {category.skills.map((skill, idx) => (
                    <Chip 
                      key={idx} 
                      label={skill} 
                      variant="outlined" 
                      sx={{ 
                        borderColor: 'rgba(255,255,255,0.2)',
                        color: 'text.secondary',
                        '&:hover': {
                          borderColor: 'primary.main',
                          color: 'primary.main',
                        }
                      }} 
                    />
                  ))}
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default Skills;
