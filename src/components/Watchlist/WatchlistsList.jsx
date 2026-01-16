import React, { useState, useMemo } from 'react';
import {
  Box,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Chip,
  IconButton,
  Typography,
  Button,
  InputAdornment,
  Select,
  MenuItem,
  FormControl,
  InputLabel
} from '@mui/material';
import {
  Search as SearchIcon,
  Visibility as VisibilityIcon,
  Add as AddIcon,
  FilterList as FilterIcon,
  Delete as DeleteIcon
} from '@mui/icons-material';

const WatchlistsList = ({ watchlists, onViewDetail, onCreateNew, onEdit, onDelete }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [triggerTypeFilter, setTriggerTypeFilter] = useState('all');

  const filteredWatchlists = useMemo(() => {
    return watchlists.filter(watchlist => {
      const matchesSearch = watchlist.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           watchlist.cameraSites.some(site => 
                             site.toLowerCase().includes(searchTerm.toLowerCase())
                           );
      const matchesStatus = statusFilter === 'all' || watchlist.status === statusFilter;
      const matchesTriggerType = triggerTypeFilter === 'all' || watchlist.triggerType === triggerTypeFilter;
      
      return matchesSearch && matchesStatus && matchesTriggerType;
    });
  }, [watchlists, searchTerm, statusFilter, triggerTypeFilter]);

  const getStatusColor = (status) => {
    return status === 'active' ? 'success' : 'default';
  };

  const getTriggerTypeLabel = (type) => {
    const labels = {
      proximity: 'Proximity',
      camera: 'Camera',
      time: 'Time Based'
    };
    return labels[type] || type;
  };

  return (
    <Box sx={{ width: '100%' }}>
      <Box sx={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        mb: 3 
      }}>
        <Typography variant="h4" component="h1" sx={{ fontWeight: 600 }}>
          Vehicle Watchlists
        </Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={onCreateNew}
          sx={{ 
            bgcolor: 'primary.main',
            '&:hover': { bgcolor: 'primary.dark' }
          }}
        >
          Create New Watchlist
        </Button>
      </Box>

      <Paper sx={{ p: 2, mb: 2 }}>
        <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', alignItems: 'center' }}>
          <TextField
            placeholder="Search watchlists or camera sites..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            size="small"
            sx={{ flexGrow: 1, minWidth: 300 }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              ),
            }}
          />
          
          <FormControl size="small" sx={{ minWidth: 150 }}>
            <InputLabel>Status</InputLabel>
            <Select
              value={statusFilter}
              label="Status"
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <MenuItem value="all">All Status</MenuItem>
              <MenuItem value="active">Active</MenuItem>
              <MenuItem value="inactive">Inactive</MenuItem>
            </Select>
          </FormControl>

          <FormControl size="small" sx={{ minWidth: 180 }}>
            <InputLabel>Trigger Type</InputLabel>
            <Select
              value={triggerTypeFilter}
              label="Trigger Type"
              onChange={(e) => setTriggerTypeFilter(e.target.value)}
            >
              <MenuItem value="all">All Types</MenuItem>
              <MenuItem value="proximity">Proximity</MenuItem>
              <MenuItem value="camera">Camera</MenuItem>
              <MenuItem value="time">Time Based</MenuItem>
            </Select>
          </FormControl>
        </Box>
      </Paper>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow sx={{ bgcolor: 'grey.100' }}>
              <TableCell sx={{ fontWeight: 600 }}>Watchlist Name</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Trigger Type</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Camera Sites</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Vehicles</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Status</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Last Alert</TableCell>
              <TableCell sx={{ fontWeight: 600 }} align="right">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredWatchlists.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} align="center" sx={{ py: 4 }}>
                  <Typography color="text.secondary">
                    No watchlists found matching your criteria
                  </Typography>
                </TableCell>
              </TableRow>
            ) : (
              filteredWatchlists.map((watchlist) => (
                <TableRow
                  key={watchlist.id}
                  hover
                  sx={{ 
                    cursor: 'pointer',
                    '&:hover': { bgcolor: 'action.hover' }
                  }}
                  onClick={() => onViewDetail(watchlist)}
                >
                  <TableCell>
                    <Typography variant="body1" sx={{ fontWeight: 500 }}>
                      {watchlist.name}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Chip 
                      label={getTriggerTypeLabel(watchlist.triggerType)} 
                      size="small"
                      color="primary"
                      variant="outlined"
                    />
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2" color="text.secondary">
                      {watchlist.cameraSites.length} site{watchlist.cameraSites.length !== 1 ? 's' : ''}
                    </Typography>
                    <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 0.5 }}>
                      {watchlist.cameraSites.slice(0, 2).join(', ')}
                      {watchlist.cameraSites.length > 2 && '...'}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2">
                      {watchlist.vehicleCount} vehicle{watchlist.vehicleCount !== 1 ? 's' : ''}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Chip 
                      label={watchlist.status} 
                      size="small"
                      color={getStatusColor(watchlist.status)}
                    />
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2" color="text.secondary">
                      {watchlist.lastAlert || 'Never'}
                    </Typography>
                  </TableCell>
                  <TableCell align="right">
                    <Box sx={{ display: 'flex', gap: 0.5, justifyContent: 'flex-end' }}>
                      <IconButton
                        size="small"
                        onClick={(e) => {
                          e.stopPropagation();
                          onViewDetail(watchlist);
                        }}
                        color="primary"
                      >
                        <VisibilityIcon />
                      </IconButton>
                      <IconButton
                        size="small"
                        onClick={(e) => {
                          e.stopPropagation();
                          onDelete(watchlist);
                        }}
                        color="error"
                      >
                        <DeleteIcon />
                      </IconButton>
                    </Box>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <Box sx={{ mt: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="body2" color="text.secondary">
          Showing {filteredWatchlists.length} of {watchlists.length} watchlists
        </Typography>
      </Box>
    </Box>
  );
};

export default WatchlistsList;
