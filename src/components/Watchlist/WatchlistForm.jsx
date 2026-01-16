import React, { useState, useEffect } from 'react';
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Chip,
  OutlinedInput,
  Grid,
  Divider,
  IconButton,
  Slider
} from '@mui/material';
import {
  Close as CloseIcon,
  Save as SaveIcon,
  Cancel as CancelIcon
} from '@mui/icons-material';
import { availableCameraSites, triggerTypes, alertFrequencies } from '../../data/watchlists';

const WatchlistForm = ({ watchlist, open, onClose, onSave }) => {
  const [formData, setFormData] = useState({
    name: '',
    triggerType: 'proximity',
    cameraSites: [],
    alertParameters: {
      proximityRadius: 500,
      timeTolerance: 15,
      alertFrequency: 'immediate',
      confidenceThreshold: 0.85
    }
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (watchlist) {
      setFormData({
        name: watchlist.name || '',
        triggerType: watchlist.triggerType || 'proximity',
        cameraSites: watchlist.cameraSites || [],
        alertParameters: {
          proximityRadius: watchlist.alertParameters?.proximityRadius || 500,
          timeTolerance: watchlist.alertParameters?.timeTolerance || 15,
          alertFrequency: watchlist.alertParameters?.alertFrequency || 'immediate',
          confidenceThreshold: watchlist.alertParameters?.confidenceThreshold || 0.85
        }
      });
    } else {
      setFormData({
        name: '',
        triggerType: 'proximity',
        cameraSites: [],
        alertParameters: {
          proximityRadius: 500,
          timeTolerance: 15,
          alertFrequency: 'immediate',
          confidenceThreshold: 0.85
        }
      });
    }
    setErrors({});
  }, [watchlist, open]);

  const handleChange = (field, value) => {
    if (field.includes('.')) {
      const [parent, child] = field.split('.');
      setFormData(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: value
        }
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [field]: value
      }));
    }
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleCameraSiteChange = (event) => {
    const value = event.target.value;
    setFormData(prev => ({
      ...prev,
      cameraSites: typeof value === 'string' ? value.split(',') : value
    }));
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = 'Watchlist name is required';
    }
    if (formData.cameraSites.length === 0) {
      newErrors.cameraSites = 'At least one camera site is required';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      onSave({
        ...formData,
        id: watchlist?.id || Date.now().toString(),
        vehicleCount: watchlist?.vehicleCount || 0,
        status: watchlist?.status || 'active',
        createdAt: watchlist?.createdAt || new Date().toISOString().split('T')[0],
        lastAlert: watchlist?.lastAlert || null
      });
      onClose();
    }
  };

  const handleCancel = () => {
    setFormData({
      name: '',
      triggerType: 'proximity',
      cameraSites: [],
      alertParameters: {
        proximityRadius: 500,
        timeTolerance: 15,
        alertFrequency: 'immediate',
        confidenceThreshold: 0.85
      }
    });
    setErrors({});
    onClose();
  };

  if (!open) return null;

  return (
    <Box
      sx={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        bgcolor: 'rgba(0, 0, 0, 0.5)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1300,
        p: 2
      }}
      onClick={handleCancel}
    >
      <Paper
        sx={{
          width: '100%',
          maxWidth: 800,
          maxHeight: '90vh',
          overflow: 'auto',
          position: 'relative'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <Box sx={{ p: 3 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
            <Typography variant="h5" component="h2" sx={{ fontWeight: 600 }}>
              {watchlist ? 'Edit Watchlist' : 'Create New Watchlist'}
            </Typography>
            <IconButton onClick={handleCancel}>
              <CloseIcon />
            </IconButton>
          </Box>

          <Divider sx={{ mb: 3 }} />

          <form onSubmit={handleSubmit}>
            <Grid container spacing={3}>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Watchlist Name"
                  value={formData.name}
                  onChange={(e) => handleChange('name', e.target.value)}
                  error={!!errors.name}
                  helperText={errors.name}
                  required
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <FormControl fullWidth>
                  <InputLabel>Trigger Type</InputLabel>
                  <Select
                    value={formData.triggerType}
                    label="Trigger Type"
                    onChange={(e) => handleChange('triggerType', e.target.value)}
                  >
                    {triggerTypes.map(type => (
                      <MenuItem key={type.value} value={type.value}>
                        {type.label}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>

              <Grid item xs={12} sm={6}>
                <FormControl fullWidth>
                  <InputLabel>Alert Frequency</InputLabel>
                  <Select
                    value={formData.alertParameters.alertFrequency}
                    label="Alert Frequency"
                    onChange={(e) => handleChange('alertParameters.alertFrequency', e.target.value)}
                  >
                    {alertFrequencies.map(freq => (
                      <MenuItem key={freq.value} value={freq.value}>
                        {freq.label}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>

              <Grid item xs={12}>
                <FormControl fullWidth error={!!errors.cameraSites}>
                  <InputLabel>Camera Sites</InputLabel>
                  <Select
                    multiple
                    value={formData.cameraSites}
                    onChange={handleCameraSiteChange}
                    input={<OutlinedInput label="Camera Sites" />}
                    renderValue={(selected) => (
                      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                        {selected.map((value) => (
                          <Chip key={value} label={value} size="small" />
                        ))}
                      </Box>
                    )}
                  >
                    {availableCameraSites.map((site) => (
                      <MenuItem key={site} value={site}>
                        {site}
                      </MenuItem>
                    ))}
                  </Select>
                  {errors.cameraSites && (
                    <Typography variant="caption" color="error" sx={{ mt: 0.5, ml: 1.75 }}>
                      {errors.cameraSites}
                    </Typography>
                  )}
                </FormControl>
              </Grid>

              <Grid item xs={12}>
                <Divider sx={{ my: 2 }}>
                  <Typography variant="subtitle2" color="text.secondary">
                    Alert Parameters
                  </Typography>
                </Divider>
              </Grid>

              {formData.triggerType === 'proximity' && (
                <Grid item xs={12} sm={6}>
                  <Typography gutterBottom>
                    Proximity Radius: {formData.alertParameters.proximityRadius} meters
                  </Typography>
                  <Slider
                    value={formData.alertParameters.proximityRadius}
                    onChange={(e, value) => handleChange('alertParameters.proximityRadius', value)}
                    min={100}
                    max={2000}
                    step={50}
                    marks={[
                      { value: 100, label: '100m' },
                      { value: 500, label: '500m' },
                      { value: 1000, label: '1km' },
                      { value: 2000, label: '2km' }
                    ]}
                  />
                </Grid>
              )}

              {formData.triggerType === 'camera' && (
                <Grid item xs={12} sm={6}>
                  <Typography gutterBottom>
                    Confidence Threshold: {(formData.alertParameters.confidenceThreshold * 100).toFixed(0)}%
                  </Typography>
                  <Slider
                    value={formData.alertParameters.confidenceThreshold}
                    onChange={(e, value) => handleChange('alertParameters.confidenceThreshold', value)}
                    min={0.5}
                    max={1}
                    step={0.05}
                    marks={[
                      { value: 0.5, label: '50%' },
                      { value: 0.75, label: '75%' },
                      { value: 0.9, label: '90%' },
                      { value: 1, label: '100%' }
                    ]}
                  />
                </Grid>
              )}

              <Grid item xs={12} sm={6}>
                <Typography gutterBottom>
                  Time Tolerance: {formData.alertParameters.timeTolerance} minutes
                </Typography>
                <Slider
                  value={formData.alertParameters.timeTolerance}
                  onChange={(e, value) => handleChange('alertParameters.timeTolerance', value)}
                  min={1}
                  max={120}
                  step={1}
                  marks={[
                    { value: 1, label: '1m' },
                    { value: 15, label: '15m' },
                    { value: 30, label: '30m' },
                    { value: 60, label: '1h' },
                    { value: 120, label: '2h' }
                  ]}
                />
              </Grid>

              <Grid item xs={12}>
                <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 2, mt: 3 }}>
                  <Button
                    variant="outlined"
                    startIcon={<CancelIcon />}
                    onClick={handleCancel}
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    variant="contained"
                    startIcon={<SaveIcon />}
                  >
                    {watchlist ? 'Update' : 'Create'} Watchlist
                  </Button>
                </Box>
              </Grid>
            </Grid>
          </form>
        </Box>
      </Paper>
    </Box>
  );
};

export default WatchlistForm;
