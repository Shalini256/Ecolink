import React, { useState } from 'react';
import { Box, TextField, Button, Typography, Card, CardContent, Grid, CircularProgress } from '@mui/material';
import GroupAddIcon from '@mui/icons-material/GroupAdd';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import PageLayout from './PageLayout';

export default function CreateCommunity() {
  const [name, setName] = useState('');
  const [tagline, setTagline] = useState('');
  const [description, setDescription] = useState('');
  const [maxMembers, setMaxMembers] = useState('');
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    
    setTimeout(() => {
      alert('Community created successfully!');
      setLoading(false);
      navigate('/community');
    }, 1000);
  };

  return (
    <PageLayout>
      <Box mb={3}>
        <Box display="flex" flexDirection="row" alignItems="center" justifyContent="center" mb={2} mt={3} width="100%" gap={1.5}>
          <GroupAddIcon color="success" sx={{ fontSize: { xs: 32, sm: 40 } }} />
          <Typography variant="h4" color="green" sx={{ fontFamily: 'Roboto, Helvetica, Arial, sans-serif', fontWeight: 700, fontSize: { xs: '1.8rem', sm: '2.2rem', md: '2.6rem' }, textAlign: 'center' }}>
            Create Community
          </Typography>
        </Box>
      </Box>
      <Grid container justifyContent="center" sx={{ px: { xs: 2, sm: 3, md: 4 } }}>
        <Grid item xs={12} sm={10} md={8} lg={6}>
          <Card sx={{ p: 2, borderRadius: 4 }}>
            <CardContent>
              <form onSubmit={handleSubmit}>
                <TextField 
                  label="Name" 
                  fullWidth 
                  required 
                  value={name} 
                  onChange={e => setName(e.target.value)} 
                  sx={{ mb: 2 }}
                />
                <TextField 
                  label="Tagline" 
                  fullWidth 
                  required 
                  value={tagline} 
                  onChange={e => setTagline(e.target.value)} 
                  sx={{ mb: 2 }}
                />
                <TextField 
                  label="Description" 
                  fullWidth 
                  required 
                  multiline 
                  rows={3}
                  value={description} 
                  onChange={e => setDescription(e.target.value)} 
                  sx={{ mb: 2 }}
                />
                <TextField 
                  label="Max Members" 
                  type="number" 
                  fullWidth 
                  required 
                  value={maxMembers} 
                  onChange={e => setMaxMembers(e.target.value)} 
                  sx={{ mb: 2 }}
                />
                <Button 
                  type="submit" 
                  variant="contained" 
                  color="success" 
                  fullWidth 
                  disabled={loading}
                  sx={{ mt: 2, py: 1.5 }}
                >
                  {loading ? <CircularProgress size={24} color="inherit" /> : 'Create Community'}
                </Button>
              </form>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </PageLayout>
  );
} 