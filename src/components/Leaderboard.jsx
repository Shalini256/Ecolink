import React, { useState } from 'react';
import { Box, Typography, Card, CardContent, Avatar, Chip, List, ListItem, ListItemAvatar, ListItemText } from '@mui/material';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import NatureIcon from '@mui/icons-material/Nature';
import PageLayout from './PageLayout';

const leaderboardData = [
  { id: 1, name: 'Eco Champion', avatar: 'https://randomuser.me/api/portraits/women/44.jpg', points: 2450, ecoScore: 98, rank: 1 },
  { id: 2, name: 'Green Warrior', avatar: 'https://randomuser.me/api/portraits/men/32.jpg', points: 2100, ecoScore: 95, rank: 2 },
  { id: 3, name: 'Nature Lover', avatar: 'https://randomuser.me/api/portraits/women/68.jpg', points: 1850, ecoScore: 92, rank: 3 },
  { id: 4, name: 'Tree Planter', avatar: 'https://randomuser.me/api/portraits/men/45.jpg', points: 1600, ecoScore: 88, rank: 4 },
  { id: 5, name: 'Eco Activist', avatar: 'https://randomuser.me/api/portraits/women/25.jpg', points: 1400, ecoScore: 85, rank: 5 },
  { id: 6, name: 'You', avatar: 'https://randomuser.me/api/portraits/men/12.jpg', points: 150, ecoScore: 75, rank: 6 }
];

export default function Leaderboard() {
  const getRankColor = (rank) => {
    if (rank === 1) return '#FFD700';
    if (rank === 2) return '#C0C0C0';
    if (rank === 3) return '#CD7F32';
    return '#4caf50';
  };

  const getRankIcon = (rank) => {
    if (rank <= 3) return <EmojiEventsIcon sx={{ color: getRankColor(rank) }} />;
    return <NatureIcon color="success" />;
  };

  return (
    <PageLayout>
      <Box display="flex" flexDirection="row" alignItems="center" justifyContent="center" mb={3} mt={3} gap={1.5}>
        <EmojiEventsIcon color="warning" fontSize="large" />
        <Typography variant="h4" color="orange" sx={{ fontWeight: 700, fontSize: '2.6rem' }}>
          Leaderboard
        </Typography>
      </Box>

      <Card sx={{ maxWidth: 600, mx: 'auto', mb: 3 }}>
        <CardContent>
          <List>
            {leaderboardData.map((user) => (
              <ListItem 
                key={user.id}
                sx={{ 
                  mb: 1, 
                  bgcolor: user.name === 'You' ? '#e8f5e8' : 'transparent',
                  borderRadius: 2,
                  border: user.name === 'You' ? '2px solid #4caf50' : 'none'
                }}
              >
                <ListItemAvatar>
                  <Box display="flex" alignItems="center" gap={1}>
                    {getRankIcon(user.rank)}
                    <Avatar src={user.avatar} />
                  </Box>
                </ListItemAvatar>
                <ListItemText
                  primary={
                    <Box display="flex" alignItems="center" gap={1}>
                      <Typography variant="h6" fontWeight={600}>
                        #{user.rank} {user.name}
                      </Typography>
                      {user.name === 'You' && <Chip label="You" color="success" size="small" />}
                    </Box>
                  }
                  secondary={
                    <Box display="flex" gap={1} mt={0.5}>
                      <Chip label={`${user.points} pts`} color="primary" size="small" />
                      <Chip label={`Eco: ${user.ecoScore}`} color="success" size="small" />
                    </Box>
                  }
                />
              </ListItem>
            ))}
          </List>
        </CardContent>
      </Card>
    </PageLayout>
  );
}