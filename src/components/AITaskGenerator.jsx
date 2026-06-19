import React, { useState, useEffect } from 'react';
import { Card, CardContent, Typography, Button, Box, Chip } from '@mui/material';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import TaskAltIcon from '@mui/icons-material/TaskAlt';
import LocationOnIcon from '@mui/icons-material/LocationOn';

const locationBasedTasks = {
  urban: [
    { task: 'Use bike-sharing or public transport today', points: 30, difficulty: 'Easy', location: 'Urban' },
    { task: 'Start a rooftop garden or balcony plants', points: 50, difficulty: 'Medium', location: 'Urban' },
    { task: 'Organize apartment building recycling program', points: 70, difficulty: 'Hard', location: 'Urban' },
    { task: 'Walk to nearby stores instead of driving', points: 25, difficulty: 'Easy', location: 'Urban' },
    { task: 'Join local urban farming community', points: 60, difficulty: 'Medium', location: 'Urban' }
  ],
  suburban: [
    { task: 'Plant native trees in your yard', points: 60, difficulty: 'Medium', location: 'Suburban' },
    { task: 'Start neighborhood composting program', points: 80, difficulty: 'Hard', location: 'Suburban' },
    { task: 'Install rain water harvesting system', points: 90, difficulty: 'Hard', location: 'Suburban' },
    { task: 'Create pollinator-friendly garden', points: 50, difficulty: 'Medium', location: 'Suburban' },
    { task: 'Organize community cleanup drive', points: 70, difficulty: 'Medium', location: 'Suburban' }
  ],
  rural: [
    { task: 'Plant fruit trees for local wildlife', points: 70, difficulty: 'Medium', location: 'Rural' },
    { task: 'Start organic farming practices', points: 100, difficulty: 'Hard', location: 'Rural' },
    { task: 'Create natural water conservation pond', points: 90, difficulty: 'Hard', location: 'Rural' },
    { task: 'Build bird houses for local species', points: 40, difficulty: 'Easy', location: 'Rural' },
    { task: 'Establish community seed bank', points: 80, difficulty: 'Hard', location: 'Rural' }
  ],
  coastal: [
    { task: 'Organize beach cleanup event', points: 60, difficulty: 'Medium', location: 'Coastal' },
    { task: 'Plant mangroves to prevent erosion', points: 90, difficulty: 'Hard', location: 'Coastal' },
    { task: 'Reduce single-use plastics near water', points: 40, difficulty: 'Easy', location: 'Coastal' },
    { task: 'Monitor local marine life health', points: 70, difficulty: 'Medium', location: 'Coastal' },
    { task: 'Create coral reef awareness campaign', points: 80, difficulty: 'Hard', location: 'Coastal' }
  ]
};

export default function AITaskGenerator() {
  const [currentTask, setCurrentTask] = useState(null);
  const [completedTasks, setCompletedTasks] = useState([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [userLocation, setUserLocation] = useState('urban');
  const [locationName, setLocationName] = useState('Your Area');

  useEffect(() => {
    detectUserLocation();
  }, []);

  const detectUserLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          // Simulate location detection based on coordinates
          const lat = position.coords.latitude;
          const lng = position.coords.longitude;
          
          // Simple location classification (in real app, use reverse geocoding)
          if (Math.abs(lat) < 30 && Math.abs(lng) < 50) {
            setUserLocation('coastal');
            setLocationName('Coastal Area');
          } else if (Math.abs(lat) > 45) {
            setUserLocation('rural');
            setLocationName('Rural Area');
          } else {
            setUserLocation(Math.random() > 0.5 ? 'urban' : 'suburban');
            setLocationName(userLocation === 'urban' ? 'Urban Area' : 'Suburban Area');
          }
        },
        () => {
          // Fallback to random location if geolocation fails
          const locations = ['urban', 'suburban', 'rural', 'coastal'];
          const randomLoc = locations[Math.floor(Math.random() * locations.length)];
          setUserLocation(randomLoc);
          setLocationName(randomLoc.charAt(0).toUpperCase() + randomLoc.slice(1) + ' Area');
        }
      );
    }
  };

  const generateTask = () => {
    setIsGenerating(true);
    setTimeout(() => {
      const locationTasks = locationBasedTasks[userLocation] || locationBasedTasks.urban;
      const availableTasks = locationTasks.filter(task => !completedTasks.includes(task.task));
      
      if (availableTasks.length > 0) {
        const randomTask = availableTasks[Math.floor(Math.random() * availableTasks.length)];
        setCurrentTask(randomTask);
      } else {
        // Reset completed tasks if all are done
        setCompletedTasks([]);
        const randomTask = locationTasks[Math.floor(Math.random() * locationTasks.length)];
        setCurrentTask(randomTask);
      }
      setIsGenerating(false);
    }, 1000);
  };

  const completeTask = () => {
    if (currentTask) {
      setCompletedTasks([...completedTasks, currentTask.task]);
      setCurrentTask(null);
    }
  };

  return (
    <Card sx={{ mb: 3, bgcolor: '#f8f9fa', border: '2px solid #4caf50' }}>
      <CardContent>
        <Box display="flex" alignItems="center" mb={2}>
          <AutoAwesomeIcon color="primary" sx={{ mr: 1 }} />
          <Typography variant="h6" color="primary">AI Eco Task Generator</Typography>
        </Box>
        <Box display="flex" alignItems="center" mb={2}>
          <LocationOnIcon color="success" sx={{ mr: 1 }} />
          <Typography variant="body2" color="success.main" fontWeight={600}>
            📍 {locationName}
          </Typography>
        </Box>
        
        {!currentTask ? (
          <Box textAlign="center">
            <Typography variant="body2" color="text.secondary" mb={2}>
              Get location-based eco tasks tailored for {locationName}! 🌍
            </Typography>
            <Button 
              variant="contained" 
              color="success" 
              onClick={generateTask}
              disabled={isGenerating}
              startIcon={<TaskAltIcon />}
            >
              {isGenerating ? 'Generating...' : 'Generate Task'}
            </Button>
          </Box>
        ) : (
          <Box>
            <Typography variant="h6" mb={1}>{currentTask.task}</Typography>
            <Box display="flex" gap={1} mb={2} flexWrap="wrap">
              <Chip label={`${currentTask.points} points`} color="success" size="small" />
              <Chip 
                label={currentTask.difficulty} 
                color={currentTask.difficulty === 'Easy' ? 'success' : currentTask.difficulty === 'Medium' ? 'warning' : 'error'} 
                size="small" 
              />
              <Chip 
                label={currentTask.location} 
                color="primary" 
                size="small" 
                icon={<LocationOnIcon />}
              />
            </Box>
            <Box display="flex" gap={1}>
              <Button variant="contained" color="success" onClick={completeTask}>
                Mark Complete
              </Button>
              <Button variant="outlined" onClick={generateTask}>
                New Task
              </Button>
            </Box>
          </Box>
        )}
        
        {completedTasks.length > 0 && (
          <Box mt={2}>
            <Typography variant="caption" color="text.secondary">
              Completed: {completedTasks.length} tasks
            </Typography>
          </Box>
        )}
      </CardContent>
    </Card>
  );
}