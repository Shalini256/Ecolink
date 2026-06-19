import React, { useState, useEffect } from 'react';
import { Box, Typography, Grid, Card, CardContent, CardActions, Chip, Tabs, Tab, Stack, CircularProgress, Button } from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import HourglassEmptyIcon from '@mui/icons-material/HourglassEmpty';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../config/firebase';
import { mockTasks } from '../data/mockTasks';
import { useAuth } from '../contexts/AuthContext';
import PageLayout from './PageLayout';
import apiService from '../services/api';

export default function Tasks() {
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState(0);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      // Try backend API first
      const backendTasks = await apiService.getTasks();
      setTasks(backendTasks);
    } catch (backendError) {
      try {
        // Fallback to Firebase
        const tasksRef = collection(db, 'tasks');
        const snapshot = await getDocs(tasksRef);
        const firebaseTasks = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setTasks(firebaseTasks.length > 0 ? firebaseTasks : mockTasks);
      } catch (firebaseError) {
        console.error('Error fetching tasks:', firebaseError);
        setTasks(mockTasks);
      }
    } finally {
      setLoading(false);
    }
  };

  const completed = tasks.filter(t => t.completedBy?.includes(user?.id));
  const incomplete = tasks.filter(t => !t.completedBy?.includes(user?.id));

  const tasksToShow = tab === 0 ? incomplete : completed;
  const isComplete = tab === 1;

  return (
    <PageLayout>
      <Box display="flex" flexDirection="row" alignItems="center" justifyContent="center" mb={2} mt={3} width="100%" gap={1.5}>
        <CheckCircleIcon color="success" fontSize="large" />
        <Typography variant="h4" color="green" sx={{ fontFamily: 'Roboto, Helvetica, Arial, sans-serif', fontWeight: 700, fontSize: '2.6rem', textAlign: 'center' }}>
          Eco-friendly Tasks
        </Typography>
      </Box>
      <Tabs value={tab} onChange={(_, v) => setTab(v)} centered sx={{ mb: 2 }}>
        <Tab label="Incomplete" icon={<HourglassEmptyIcon color="primary" />} iconPosition="start" />
        <Tab label="Complete" icon={<CheckCircleIcon color="success" />} iconPosition="start" />
      </Tabs>
      {loading ? (
        <Box display="flex" justifyContent="center" mt={4}>
          <CircularProgress color="success" />
        </Box>
      ) : (
        <Grid container spacing={{ xs: 2, sm: 3 }} justifyContent="center" sx={{ px: { xs: 1, sm: 2 } }}>
          {tasksToShow.length === 0 ? (
            <Grid item xs={12}>
              <Typography align="center" color="text.secondary" mt={4}>
                {isComplete ? 'No completed tasks yet.' : 'All tasks completed!'}
              </Typography>
            </Grid>
          ) : (
            tasksToShow.map(task => (
              <Grid item xs={12} sm={6} md={4} lg={3} key={task.id} display="flex">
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
                      {isComplete ? <CheckCircleIcon color="success" /> : <HourglassEmptyIcon color="primary" />}
                      <Typography variant="h6" fontWeight={600} sx={{ fontSize: { xs: '1rem', sm: '1.25rem' } }}>{task.title}</Typography>
                    </Stack>
                    <Typography variant="body2" color="text.secondary" mb={2} sx={{ fontSize: { xs: '0.75rem', sm: '0.875rem' } }}>{task.description}</Typography>
                  </CardContent>
                  <CardActions sx={{ justifyContent: 'space-between', px: { xs: 1.5, sm: 2 }, pb: { xs: 1.5, sm: 2 } }}>
                    <Chip label={`+${task.points} pts`} color={isComplete ? 'success' : 'primary'} size="small" sx={{ fontSize: { xs: '0.6rem', sm: '0.75rem' } }} />
                    <Chip label={isComplete ? 'Complete' : 'Incomplete'} color={isComplete ? 'success' : 'primary'} icon={isComplete ? <CheckCircleIcon /> : <HourglassEmptyIcon />} variant="outlined" size="small" sx={{ fontSize: { xs: '0.6rem', sm: '0.75rem' } }} />
                  </CardActions>
                </Card>
              </Grid>
            ))
          )}
        </Grid>
      )}
    </PageLayout>
  );
} 