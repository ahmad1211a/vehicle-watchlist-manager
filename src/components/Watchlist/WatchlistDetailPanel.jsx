import React from 'react';
import {
  Drawer,
  Box,
  Typography,
  IconButton,
  Divider,
  Chip,
  List,
  ListItem,
  ListItemText,
  Paper,
  Grid,
  Button
} from '@mui/material';
import {
  Close as CloseIcon,
  Edit as EditIcon,
  Delete as DeleteIcon
} from '@mui/icons-material';

const WatchlistDetailPanel = ({ watchlist, open, onClose, onEdit, onDelete }) => {
  if (!watchlist) return null;

  const getStatusColor = (status) => {
    return status === 'active' ? 'success' : 'default';
  };

  const getTriggerTypeLabel = (type) => {
    const labels = {
      proximity: 'Proximity Based',
      camera: 'Camera Detection',
      time: 'Time Based'
    };
    return labels[type] || type;
  };

  const formatParameter = (key, value) => {
    const labels = {
      proximityRadius: 'Proximity Radius',
      timeTolerance: 'Time Tolerance',
      alertFrequency: 'Alert Frequency',
      confidenceThreshold: 'Confidence Threshold'
    };
    
    let formattedValue = value;
    if (key === 'proximityRadius') {
      formattedValue = `${value} meters`;
    } else if (key === 'timeTolerance') {
      formattedValue = `${value} minutes`;
    } else if (key === 'alertFrequency') {
      const frequencies = {
        immediate: 'Immediate',
        batch: 'Batch (Every 15 min)',
        hourly: 'Hourly',
        daily: 'Daily Summary'
      };
      formattedValue = frequencies[value] || value;
    } else if (key === 'confidenceThreshold') {
      formattedValue = `${(value * 100).toFixed(0)}%`;
    }
    
    return { label: labels[key] || key, value: formattedValue };
  };

  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={onClose}
      PaperProps={{
        sx: { width: { xs: '100%', sm: 500 } }
      }}
    >
      <Box sx={{ p: 3, height: '100%', overflow: 'auto' }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography variant="h5" component="h2" sx={{ fontWeight: 600 }}>
            Watchlist Details
          </Typography>
          <Box>
            <IconButton onClick={onEdit} color="primary" sx={{ mr: 1 }}>
              <EditIcon />
            </IconButton>
            <IconButton onClick={onClose}>
              <CloseIcon />
            </IconButton>
          </Box>
        </Box>

        <Divider sx={{ mb: 3 }} />

        <Grid container spacing={2}>
          <Grid item xs={12}>
            <Paper sx={{ p: 2, bgcolor: 'grey.50' }}>
              <Typography variant="h6" sx={{ mb: 1, fontWeight: 600 }}>
                {watchlist.name}
              </Typography>
              <Box sx={{ display: 'flex', gap: 1, mt: 1 }}>
                <Chip 
                  label={watchlist.status} 
                  size="small"
                  color={getStatusColor(watchlist.status)}
                />
                <Chip 
                  label={getTriggerTypeLabel(watchlist.triggerType)} 
                  size="small"
                  color="primary"
                  variant="outlined"
                />
              </Box>
            </Paper>
          </Grid>

          <Grid item xs={12}>
            <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>
              Basic Information
            </Typography>
            <List dense>
              <ListItem>
                <ListItemText
                  primary="Watchlist ID"
                  secondary={watchlist.id}
                />
              </ListItem>
              <ListItem>
                <ListItemText
                  primary="Vehicle Count"
                  secondary={`${watchlist.vehicleCount} vehicle${watchlist.vehicleCount !== 1 ? 's' : ''}`}
                />
              </ListItem>
              <ListItem>
                <ListItemText
                  primary="Created"
                  secondary={new Date(watchlist.createdAt).toLocaleDateString()}
                />
              </ListItem>
              <ListItem>
                <ListItemText
                  primary="Last Alert"
                  secondary={watchlist.lastAlert || 'Never'}
                />
              </ListItem>
            </List>
          </Grid>

          <Grid item xs={12}>
            <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>
              Camera Sites ({watchlist.cameraSites.length})
            </Typography>
            <Paper sx={{ p: 2, bgcolor: 'grey.50' }}>
              <List dense>
                {watchlist.cameraSites.map((site, index) => (
                  <ListItem key={index}>
                    <ListItemText
                      primary={site}
                      primaryTypographyProps={{ variant: 'body2' }}
                    />
                  </ListItem>
                ))}
              </List>
            </Paper>
          </Grid>

          <Grid item xs={12}>
            <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>
              Alert Parameters
            </Typography>
            <Paper sx={{ p: 2, bgcolor: 'grey.50' }}>
              <List dense>
                {Object.entries(watchlist.alertParameters).map(([key, value]) => {
                  const { label, value: formattedValue } = formatParameter(key, value);
                  return (
                    <ListItem key={key}>
                      <ListItemText
                        primary={label}
                        secondary={formattedValue}
                      />
                    </ListItem>
                  );
                })}
              </List>
            </Paper>
          </Grid>

          <Grid item xs={12}>
            <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 2, mt: 2 }}>
              <Button
                variant="outlined"
                color="error"
                startIcon={<DeleteIcon />}
                onClick={() => onDelete(watchlist)}
              >
                Delete Watchlist
              </Button>
            </Box>
          </Grid>
        </Grid>
      </Box>
    </Drawer>
  );
};

export default WatchlistDetailPanel;
