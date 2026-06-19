import React, { useState } from 'react';
import { Box, Typography, Card, CardContent, CardActions, Button, Chip, Grid, Tabs, Tab, Stack, Avatar } from '@mui/material';
import GroupsIcon from '@mui/icons-material/Groups';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import PersonIcon from '@mui/icons-material/Person';
import { useAuth } from '../contexts/AuthContext';
import PageLayout from './PageLayout';

const communities = [
  {
    id: 1,
    name: 'Tree Planters',
    admin: 1,
    members: [1, 2],
    tagline: 'Let\'s make the world greener!',
    description: 'A community for tree planting enthusiasts.',
  },
  {
    id: 2,
    name: 'Beach Cleaners',
    admin: 2,
    members: [1],
    tagline: 'Keep our beaches clean!',
    description: 'Join us for regular beach cleanups.',
  },
];

export default function Community() {
  const { user } = useAuth();
  const [tab, setTab] = useState(0);

  const userCommunities = communities.filter(c => Math.random() > 0.5);
  const communitiesToShow = tab === 0 ? communities : userCommunities;

  return (
    <PageLayout>
      <Box display="flex" flexDirection="row" alignItems="center" justifyContent="center" mb={2} mt={3} width="100%" gap={1.5}>
        <GroupsIcon color="success" fontSize="large" />
        <Typography variant="h4" color="green" sx={{ fontWeight: 700, fontSize: '2.6rem', textAlign: 'center' }}>
          Communities
        </Typography>
      </Box>
      <Tabs value={tab} onChange={(_, v) => setTab(v)} centered sx={{ mb: 2 }}>
        <Tab label="All Communities" icon={<GroupsIcon color="primary" />} iconPosition="start" />
        <Tab label="Your Communities" icon={<PersonIcon color="success" />} iconPosition="start" />
      </Tabs>
      <Grid container spacing={3} justifyContent="center">
        {communitiesToShow.map(c => (
          <Grid item xs={12} sm={6} md={4} key={c.id}>
            <Card sx={{ minHeight: 180 }}>
              <CardContent>
                <Stack direction="row" alignItems="center" spacing={1} mb={1}>
                  <Avatar sx={{ bgcolor: 'success.light', color: 'white' }}>{c.name[0]}</Avatar>
                  <Typography variant="h6" fontWeight={600}>{c.name}</Typography>
                </Stack>
                <Typography variant="body2" color="text.secondary" mb={1}>{c.tagline}</Typography>
                <Stack direction="row" spacing={1} mb={1}>
                  <Chip icon={<AdminPanelSettingsIcon />} label="Admin" size="small" color="primary" />
                  <Chip icon={<GroupsIcon />} label={`${c.members.length} members`} size="small" color="success" />
                </Stack>
              </CardContent>
              <CardActions>
                <Button variant="contained" color="success">View</Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>
    </PageLayout>
  );
}