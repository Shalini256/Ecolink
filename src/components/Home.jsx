import React, { useState } from 'react';
import Feed from './Feed';
import Banner from './Banner';
import ProfilePreview from './ProfilePreview';
import PageLayout from './PageLayout';
import AITaskGenerator from './AITaskGenerator';
import { Box, Typography, Stack, Card, CardContent, Grid, Button, Chip } from '@mui/material';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import NatureIcon from '@mui/icons-material/Nature';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import GroupIcon from '@mui/icons-material/Group';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Home() {
  const [showProfile, setShowProfile] = useState(false);
  const [userStats, setUserStats] = useState({ ecoScore: 85, points: 150, communities: 5 });
  const { user } = useAuth();
  const navigate = useNavigate();

  const handlePlantTrees = () => {
    setUserStats(prev => ({ ...prev, points: prev.points + 20, ecoScore: prev.ecoScore + 2 }));
    alert('🌱 Great! You joined a tree planting event. +20 points!');
  };

  const handleAITasks = () => {
    try {
      const element = document.querySelector('.ai-task-generator');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } catch (error) {
      console.log('Scroll to AI tasks');
    }
  };

  const handleTrackProgress = () => {
    alert(`📊 Your Progress:\n🌱 Eco Score: ${userStats.ecoScore}/100\n⭐ Points: ${userStats.points}\n🏆 Rank: Eco Champion`);
  };

  const handleCommunities = () => {
    try {
      navigate('/community');
    } catch (error) {
      console.error('Navigation error:', error);
    }
  };

  return (
    <PageLayout onProfileClick={() => setShowProfile(true)}>
      {/* Hero Section */}
      <Box 
        sx={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          borderRadius: 3,
          p: 4,
          mb: 3,
          color: 'white',
          position: 'relative',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.4)',
            borderRadius: 3
          }
        }}
      >
        <Box position="relative" zIndex={1}>
          <Typography variant="h3" fontWeight="bold" mb={2}>
            Welcome back, Eco Warrior! 🌱
          </Typography>
          <Typography variant="h6" mb={3}>
            Make a difference today with eco-friendly actions
          </Typography>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={4}>
              <Chip icon={<NatureIcon />} label={`Eco Score: ${userStats.ecoScore}`} color="success" />
            </Grid>
            <Grid item xs={12} sm={4}>
              <Chip icon={<TrendingUpIcon />} label={`${userStats.points} Points`} color="primary" />
            </Grid>
            <Grid item xs={12} sm={4}>
              <Chip icon={<GroupIcon />} label={`${userStats.communities} Communities`} color="secondary" />
            </Grid>
          </Grid>
        </Box>
      </Box>

      {/* Quick Actions */}
      <Grid container spacing={2} mb={3} justifyContent="center">
        <Grid item xs={12} sm={6} md={3}>
          <Card 
            sx={{ 
              textAlign: 'center', 
              p: 2, 
              bgcolor: '#e8f5e8', 
              cursor: 'pointer',
              '&:hover': { transform: 'scale(1.05)', boxShadow: 3 }
            }}
            onClick={handlePlantTrees}
          >
            <CardContent>
              <NatureIcon color="success" sx={{ fontSize: 40, mb: 1 }} />
              <Typography variant="h6">Plant Trees</Typography>
              <Typography variant="body2" color="text.secondary">Join tree planting events</Typography>
              <Button size="small" color="success" sx={{ mt: 1 }}>Join Event</Button>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card 
            sx={{ 
              textAlign: 'center', 
              p: 2, 
              bgcolor: '#e3f2fd',
              cursor: 'pointer',
              '&:hover': { transform: 'scale(1.05)', boxShadow: 3 }
            }}
            onClick={handleAITasks}
          >
            <CardContent>
              <AutoAwesomeIcon color="primary" sx={{ fontSize: 40, mb: 1 }} />
              <Typography variant="h6">AI Tasks</Typography>
              <Typography variant="body2" color="text.secondary">Get smart eco suggestions</Typography>
              <Button size="small" color="primary" sx={{ mt: 1 }}>Get Tasks</Button>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card 
            sx={{ 
              textAlign: 'center', 
              p: 2, 
              bgcolor: '#fff3e0',
              cursor: 'pointer',
              '&:hover': { transform: 'scale(1.05)', boxShadow: 3 }
            }}
            onClick={handleTrackProgress}
          >
            <CardContent>
              <TrendingUpIcon color="warning" sx={{ fontSize: 40, mb: 1 }} />
              <Typography variant="h6">Track Progress</Typography>
              <Typography variant="body2" color="text.secondary">Monitor your impact</Typography>
              <Button size="small" color="warning" sx={{ mt: 1 }}>View Stats</Button>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card 
            sx={{ 
              textAlign: 'center', 
              p: 2, 
              bgcolor: '#f3e5f5',
              cursor: 'pointer',
              '&:hover': { transform: 'scale(1.05)', boxShadow: 3 }
            }}
            onClick={handleCommunities}
          >
            <CardContent>
              <GroupIcon color="secondary" sx={{ fontSize: 40, mb: 1 }} />
              <Typography variant="h6">Communities</Typography>
              <Typography variant="body2" color="text.secondary">Connect with others</Typography>
              <Button size="small" color="secondary" sx={{ mt: 1 }}>Explore</Button>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <div className="ai-task-generator">
        <AITaskGenerator />
      </div>
      

      
      <Box mb={3}>
        <Box display="flex" flexDirection="row" alignItems="center" justifyContent="center" mb={2} gap={1.5}>
          <AutoAwesomeIcon color="success" fontSize="large" />
          <Typography variant="h4" color="green" sx={{ fontWeight: 700 }}>
            Community Feed
          </Typography>
        </Box>
      </Box>
      
      <Feed />
      <Banner />
      {showProfile && <ProfilePreview onClose={() => setShowProfile(false)} />}
    </PageLayout>
  );
} 