import React, { useState } from 'react';
import { Box } from '@mui/material';
import WatchlistsList from './WatchlistsList';
import WatchlistDetailPanel from './WatchlistDetailPanel';
import WatchlistForm from './WatchlistForm';
import DeleteConfirmationDialog from './DeleteConfirmationDialog';
import { mockWatchlists } from '../../data/watchlists';

const WatchlistContainer = () => {
  // State for watchlists data
  const [watchlists, setWatchlists] = useState(mockWatchlists);
  
  // State for detail panel
  const [selectedWatchlist, setSelectedWatchlist] = useState(null);
  const [detailPanelOpen, setDetailPanelOpen] = useState(false);
  
  // State for form
  const [formOpen, setFormOpen] = useState(false);
  const [editingWatchlist, setEditingWatchlist] = useState(null);
  
  // State for delete confirmation dialog
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [watchlistToDelete, setWatchlistToDelete] = useState(null);

  // Handler to view watchlist details
  const handleViewDetail = (watchlist) => {
    setSelectedWatchlist(watchlist);
    setDetailPanelOpen(true);
  };

  // Handler to close detail panel
  const handleCloseDetail = () => {
    setDetailPanelOpen(false);
    setSelectedWatchlist(null);
  };

  // Handler to create new watchlist
  const handleCreateNew = () => {
    setEditingWatchlist(null);
    setFormOpen(true);
  };

  // Handler to edit watchlist
  const handleEdit = () => {
    setEditingWatchlist(selectedWatchlist);
    setDetailPanelOpen(false);
    setFormOpen(true);
  };

  // Handler to save watchlist (create or update)
  const handleSaveWatchlist = (watchlistData) => {
    if (editingWatchlist) {
      // Update existing watchlist
      setWatchlists(prev =>
        prev.map(w => w.id === watchlistData.id ? watchlistData : w)
      );
    } else {
      // Add new watchlist
      setWatchlists(prev => [...prev, watchlistData]);
    }
    setFormOpen(false);
    setEditingWatchlist(null);
  };

  // Handler to close form
  const handleCloseForm = () => {
    setFormOpen(false);
    setEditingWatchlist(null);
  };

  // Handler to delete watchlist
  const handleDeleteWatchlist = (watchlistId) => {
    setWatchlists(prev => prev.filter(w => w.id !== watchlistId));
    // Close detail panel if the deleted watchlist was selected
    if (selectedWatchlist && selectedWatchlist.id === watchlistId) {
      setDetailPanelOpen(false);
      setSelectedWatchlist(null);
    }
  };

  // Handler when delete button is clicked
  const handleDeleteClick = (watchlist) => {
    setWatchlistToDelete(watchlist);
    setDeleteDialogOpen(true);
  };

  // Handler to confirm delete
  const handleConfirmDelete = () => {
    if (watchlistToDelete) {
      handleDeleteWatchlist(watchlistToDelete.id);
      setDeleteDialogOpen(false);
      setWatchlistToDelete(null);
    }
  };

  // Handler to cancel delete
  const handleCancelDelete = () => {
    setDeleteDialogOpen(false);
    setWatchlistToDelete(null);
  };

  return (
    <Box sx={{ padding: "24px", minHeight: "100vh", backgroundColor: "#f5f5f5" }}>
      <WatchlistsList
        watchlists={watchlists}
        onViewDetail={handleViewDetail}
        onCreateNew={handleCreateNew}
        onEdit={handleEdit}
        onDelete={handleDeleteClick}
      />
      
      <WatchlistDetailPanel
        watchlist={selectedWatchlist}
        open={detailPanelOpen}
        onClose={handleCloseDetail}
        onEdit={handleEdit}
        onDelete={handleDeleteClick}
      />

      <WatchlistForm
        watchlist={editingWatchlist}
        open={formOpen}
        onClose={handleCloseForm}
        onSave={handleSaveWatchlist}
      />

      <DeleteConfirmationDialog
        open={deleteDialogOpen}
        watchlistName={watchlistToDelete?.name || ''}
        onConfirm={handleConfirmDelete}
        onCancel={handleCancelDelete}
      />
    </Box>
  );
};

export default WatchlistContainer;
