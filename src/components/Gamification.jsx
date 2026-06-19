import React, { useState, useEffect } from 'react';
import { Box, Typography, Card, CardContent, LinearProgress, Chip, Grid, Avatar, Button } from '@mui/material';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import StarIcon from '@mui/icons-material/Star';
import LocalFireDepartmentIcon from '@mui/icons-material/LocalFireDepartment';
import NatureIcon from '@mui/icons-material/Nature';

const badges = [
  { id: 1, name: 'Tree Planter', icon: '🌳', description: 'Plant 10 trees', unlocked: true },
  { id: 2, name: 'Eco Warrior', icon: '⚔️', description: 'Complete 50 tasks', unlocked: true },
  { id: 3, name: 'Green Champion', icon: '🏆', description: 'Reach 1000 points', unlocked: false },
  { id: 4, name: 'Nature Lover', icon: '🌿', description: 'Join 5 communities', unlocked: true },
];

export default function Gamification() {
  const [userStats, setUserStats] = useState({
    level: 5,
    xp: 750,
    xpToNext: 1000,
    streak: 7,
    totalPoints: 1250,
    badges: badges.filter(b => b.unlocked).length
  });

  const progressPercent = (userStats.xp / userStats.xpToNext) * 100;

  const claimDailyReward = () => {
    setUserStats(prev => ({
      ...prev,
      xp: prev.xp + 50,
      totalPoints: prev.totalPoints + 50,
      streak: prev.streak + 1
    }));
  };

  useEffect(() => {
    // Update stats display when component mounts
    setUserStats(prev => ({ ...prev }));
  }, []);

  return (
    <Box>
      {/* Level Progress */}
      <Card sx={{ mb: 3, background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white' }}>
        <CardContent>
          <Box display="flex" alignItems="center" justifyContent="between" mb={2}>
            <Typography variant="h5" fontWeight="bold">Level {userStats.level}</Typography>
            <Chip icon={<StarIcon />} label={`${userStats.xp}/${userStats.xpToNext} XP`} sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: 'white' }} />
          </Box>
          <LinearProgress 
            variant="determinate" 
            value={progressPercent} 
            sx={{ height: 10, borderRadius: 5, bgcolor: 'rgba(255,255,255,0.3)' }}
          />
          <Typography variant="body2" mt={1}>
            {userStats.xpToNext - userStats.xp} XP to Level {userStats.level + 1}
          </Typography>
        </CardContent>
      </Card>

      {/* Stats Cards */}
      <Box display="flex" justifyContent="center" mb={3}>
        <Grid container spacing={3} maxWidth={800}>
          <Grid item xs={6} sm={3}>
            <Card sx={{ 
              textAlign: 'center', 
              bgcolor: '#fff3e0',
              transition: 'transform 0.2s, box-shadow 0.2s',
              '&:hover': { transform: 'translateY(-4px)', boxShadow: 4 }
            }}>
              <CardContent sx={{ py: 3 }}>
                <LocalFireDepartmentIcon sx={{ fontSize: 48, color: '#ff9800', mb: 1 }} />
                <Typography variant="h4" fontWeight="bold" color="#ff9800">
                  {userStats.streak}
                </Typography>
                <Typography variant="body2" color="text.secondary" fontWeight={600}>
                  Day Streak
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={6} sm={3}>
            <Card sx={{ 
              textAlign: 'center', 
              bgcolor: '#e8f5e8',
              transition: 'transform 0.2s, box-shadow 0.2s',
              '&:hover': { transform: 'translateY(-4px)', boxShadow: 4 }
            }}>
              <CardContent sx={{ py: 3 }}>
                <StarIcon sx={{ fontSize: 48, color: '#4caf50', mb: 1 }} />
                <Typography variant="h4" fontWeight="bold" color="#4caf50">
                  {userStats.totalPoints}
                </Typography>
                <Typography variant="body2" color="text.secondary" fontWeight={600}>
                  Total Points
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={6} sm={3}>
            <Card sx={{ 
              textAlign: 'center', 
              bgcolor: '#e3f2fd',
              transition: 'transform 0.2s, box-shadow 0.2s',
              '&:hover': { transform: 'translateY(-4px)', boxShadow: 4 }
            }}>
              <CardContent sx={{ py: 3 }}>
                <EmojiEventsIcon sx={{ fontSize: 48, color: '#2196f3', mb: 1 }} />
                <Typography variant="h4" fontWeight="bold" color="#2196f3">
                  {userStats.badges}
                </Typography>
                <Typography variant="body2" color="text.secondary" fontWeight={600}>
                  Badges
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={6} sm={3}>
            <Card sx={{ 
              textAlign: 'center', 
              bgcolor: '#f3e5f5',
              transition: 'transform 0.2s, box-shadow 0.2s',
              '&:hover': { transform: 'translateY(-4px)', boxShadow: 4 }
            }}>
              <CardContent sx={{ py: 3 }}>
                <NatureIcon sx={{ fontSize: 48, color: '#9c27b0', mb: 1 }} />
                <Typography variant="h4" fontWeight="bold" color="#9c27b0">
                  {userStats.level}
                </Typography>
                <Typography variant="body2" color="text.secondary" fontWeight={600}>
                  Eco Level
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Box>

      {/* Daily Reward */}
      <Box display="flex" justifyContent="center" mb={3}>
        <Card sx={{ 
          maxWidth: 600, 
          bgcolor: '#fff8e1', 
          border: '2px solid #ffc107',
          boxShadow: '0 4px 20px rgba(255, 193, 7, 0.3)'
        }}>
          <CardContent>
            <Box display="flex" alignItems="center" justifyContent="space-between" flexWrap="wrap" gap={2}>
              <Box>
                <Typography variant="h6" color="#f57c00" fontWeight="bold">
                  🎁 Daily Reward Available!
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Claim your daily 50 XP bonus to maintain your streak
                </Typography>
              </Box>
              <Button 
                variant="contained" 
                color="warning" 
                onClick={claimDailyReward}
                sx={{ 
                  fontWeight: 'bold',
                  px: 3,
                  py: 1.5,
                  fontSize: '1.1rem'
                }}
              >
                Claim +50 XP
              </Button>
            </Box>
          </CardContent>
        </Card>
      </Box>

      {/* Badges */}
      <Card>
        <CardContent>
          <Typography variant="h6" mb={2}>Achievements</Typography>
          <Grid container spacing={2}>
            {badges.map(badge => (
              <Grid item xs={6} sm={3} key={badge.id}>
                <Card sx={{ 
                  textAlign: 'center', 
                  opacity: badge.unlocked ? 1 : 0.5,
                  bgcolor: badge.unlocked ? '#e8f5e8' : '#f5f5f5'
                }}>
                  <CardContent>
                    <Typography variant="h3" mb={1}>{badge.icon}</Typography>
                    <Typography variant="subtitle2" fontWeight="bold">{badge.name}</Typography>
                    <Typography variant="caption" color="text.secondary">{badge.description}</Typography>
                    {badge.unlocked && <Chip label="Unlocked" color="success" size="small" sx={{ mt: 1 }} />}
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </CardContent>
      </Card>
    </Box>
  );
}