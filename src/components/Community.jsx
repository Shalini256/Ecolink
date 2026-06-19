import React, { useState } from 'react';
import { Box, Typography, Card, CardContent, CardActions, Button, Chip, Grid, Tabs, Tab, Stack, Avatar } from '@mui/material';
import GroupsIcon from '@mui/icons-material/Groups';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import PersonIcon from '@mui/icons-material/Person';
import { mockCommunities } from '../data/mockCommunities';
import { mockUsers } from '../data/mockUsers';
import { useAuth } from '../contexts/AuthContext';
import CommunityPreview from './CommunityPreview';
import PageLayout from './PageLayout';

function getUserById(id) {
  return mockUsers.find(u => u.id === id);
}

export default function Community() {
  const { user } = useAuth();
  const [selectedCommunity, setSelectedCommunity] = useState(null);
  const [tab, setTab] = useState(0);

  const userCommunities = mockCommunities.filter(c => 
    user?.communitiesJoined?.includes(c.id) || Math.random() > 0.5
  );
  const communitiesToShow = tab === 0 ? mockCommunities : userCommunities;

  return (
    <PageLayout>
      <Box display="flex" flexDirection="row" alignItems="center" justifyContent="center" mb={2} mt={3} width="100%" gap={1.5}>
        <GroupsIcon color="success" fontSize="large" />
        <Typography variant="h4" color="green" sx={{ fontFamily: 'Roboto, Helvetica, Arial, sans-serif', fontWeight: 700, fontSize: '2.6rem', textAlign: 'center' }}>
          Communities
        </Typography>
      </Box>
      <Tabs value={tab} onChange={(_, v) => setTab(v)} centered sx={{ mb: 2 }}>
        <Tab label="All Communities" icon={<GroupsIcon color="primary" />} iconPosition="start" />
        <Tab label="Your Communities" icon={<PersonIcon color="success" />} iconPosition="start" />
      </Tabs>
      <Grid container spacing={{ xs: 2, sm: 3 }} justifyContent="center" sx={{ px: { xs: 1, sm: 2 } }}>
        {communitiesToShow.length === 0 ? (
          <Grid item xs={12}>
            <Typography align="center" color="text.secondary" mt={4}>
              {tab === 1 ? 'You have not joined any communities yet.' : 'No communities found.'}
            </Typography>
          </Grid>
        ) : (
          communitiesToShow.map(c => (
            <Grid item xs={12} sm={6} md={4} lg={3} key={c.id} display="flex">
              <Card className="glass-card" sx={{ 
                width: '100%', 
                minHeight: { xs: 160, sm: 180 }, 
                display: 'flex', 
                flexDirection: 'column', 
                justifyContent: 'space-between', 
                animation: 'fadeIn 0.7s' 
              }}>
                <CardContent sx={{ p: { xs: 1.5, sm: 2 } }}>
                  <Stack direction="row" alignItems="center" spacing={1} mb={1}>
                    <Avatar sx={{ bgcolor: 'success.light', color: 'white', width: { xs: 32, sm: 36 }, height: { xs: 32, sm: 36 } }}>{c.name[0]}</Avatar>
                    <Typography variant="h6" fontWeight={600} sx={{ fontSize: { xs: '1rem', sm: '1.25rem' } }}>{c.name}</Typography>
                  </Stack>
                  <Typography variant="body2" color="text.secondary" mb={1} sx={{ fontSize: { xs: '0.75rem', sm: '0.875rem' } }}>{c.tagline}</Typography>
                  <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1} alignItems={{ xs: 'flex-start', sm: 'center' }} mb={1}>
                    <Chip icon={<AdminPanelSettingsIcon />} label={`Admin: ${getUserById(c.admin)?.name || 'Admin'}`} size="small" color="primary" sx={{ fontSize: { xs: '0.6rem', sm: '0.75rem' } }} />
                    <Chip icon={<GroupsIcon />} label={`${c.members?.length || 0} members`} size="small" color="success" sx={{ fontSize: { xs: '0.6rem', sm: '0.75rem' } }} />
                  </Stack>
                </CardContent>
                <CardActions sx={{ justifyContent: 'flex-end', px: { xs: 1.5, sm: 2 }, pb: { xs: 1.5, sm: 2 } }}>
                  <Button variant="contained" color="success" size={{ xs: 'small', sm: 'medium' }} onClick={() => setSelectedCommunity(c)}>
                    View
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          ))
        )}
      </Grid>
      {selectedCommunity && (
        <Box position="fixed" top={0} left={0} width="100vw" height="100vh" bgcolor="rgba(0,0,0,0.3)" zIndex={2000} display="flex" justifyContent="center" alignItems="center">
          <CommunityPreview community={selectedCommunity} userId={user?._id || user?.id || '1'} onClose={() => setSelectedCommunity(null)} />
        </Box>
      )}
    </PageLayout>
  );
} 