import React from 'react';
import { Box, Typography, Grid, Card, CardContent, Chip, Icon } from '@mui/material';

const projectData = [
  {
    title: "GIS-Based Applications",
    description: "Built responsive and user-friendly interfaces for complex Geographic Information System applications. Projects include CIDCO-GIS, NAINA, MRSAC, PWS, and MMRDA.",
    icon: <Icon color="primary" fontSize="large">map</Icon>,
    tags: ["React.js", "Maps API", "Responsive UI"]
  },
  {
    title: "Enterprise Solutions & Dashboards",
    description: "Designed and developed interactive dashboards and comprehensive web applications such as TPCOOL, UPCCL, PSSI, and DPMS.",
    icon: <Icon color="primary" fontSize="large">desktop_windows</Icon>,
    tags: ["Next.js", "Dashboards", "Data Visualization"]
  },
  {
    title: "SAP-Based Internal Portals",
    description: "Developed and designed frontend for multiple SAP-based enterprise portals including Helpdesk UI systems, Travel Desk, and corporate Intranet applications.",
    icon: <Icon color="primary" fontSize="large">business_center</Icon>,
    tags: ["HTML5", "Bootstrap", "Performance Optimization"]
  }
];

const Projects = () => {
  return (
    <Box sx={{ py: 8 }}>
      <Typography variant="h2" sx={{ mb: 6, fontWeight: 700 }}>
        Key Projects
      </Typography>

      <Grid container spacing={4}>
        {projectData.map((project, index) => (
          <Grid item xs={12} md={4} key={index}>
            <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
              <CardContent sx={{ flexGrow: 1, p: 4 }}>
                <Box sx={{ mb: 2 }}>{project.icon}</Box>
                <Typography variant="h5" sx={{ mb: 2, fontWeight: 600 }}>
                  {project.title}
                </Typography>
                <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
                  {project.description}
                </Typography>
                <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                  {project.tags.map((tag, idx) => (
                    <Chip key={idx} label={tag} size="small" sx={{ bgcolor: 'rgba(255, 255, 255, 0.05)', color: 'text.secondary' }} />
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

export default Projects;
