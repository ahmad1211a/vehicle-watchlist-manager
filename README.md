# Vehicle Watchlist Management Tool

A React-based investigative/alerting tool UI for managing vehicle watchlists. This application allows users to create, view, search, and filter vehicle watchlists that define alert triggers based on camera sites, proximity, and time tolerance.

## Features

- **Watchlists List Screen**: View all watchlists in a searchable, filterable table
  - Search by watchlist name or camera sites
  - Filter by status (active/inactive) and trigger type
  - Click on any watchlist to view details in a side panel
  
- **Watchlist Detail Panel**: View detailed information about a watchlist
  - Basic information (ID, vehicle count, creation date, last alert)
  - List of linked camera sites
  - Alert parameters configuration
  - Edit button to modify watchlist

- **Watchlist Creation/Edit Form**: Create new watchlists or edit existing ones
  - Configure watchlist name
  - Select trigger type (Proximity, Camera Detection, Time Based)
  - Link multiple camera sites
  - Set alert parameters:
    - Proximity radius (for proximity-based triggers)
    - Confidence threshold (for camera-based triggers)
    - Time tolerance
    - Alert frequency

## Technology Stack

- React 18
- Material-UI (MUI) v7
- Vite
- Emotion (for styling)

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm

### Installation

1. Navigate to the project directory:
```bash
cd my-react-app
```

2. Install dependencies (if not already installed):
```bash
npm install
```

### Running the Application

Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173` (or the port shown in the terminal).

### Building for Production

Build the application for production:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

## Project Structure

```
src/
├── components/
│   └── Watchlist/
│       ├── WatchlistsList.jsx      # Main list view with search/filter
│       ├── WatchlistDetailPanel.jsx # Side panel for viewing details
│       └── WatchlistForm.jsx        # Form for creating/editing
├── data/
│   └── watchlists.js                # Mock data and constants
├── App.jsx                          # Main application component
└── main.jsx                         # Application entry point
```

## Usage

1. **Viewing Watchlists**: The main screen displays all watchlists in a table. Use the search bar to find specific watchlists or filter by status/trigger type.

2. **Viewing Details**: Click on any watchlist row or the eye icon to open the detail panel on the right side.

3. **Creating a Watchlist**: Click the "Create New Watchlist" button to open the creation form. Fill in the required fields and click "Create Watchlist".

4. **Editing a Watchlist**: Open a watchlist's detail panel and click the edit icon, or click the edit button in the detail panel.

## Mock Data

The application comes with 5 sample watchlists to demonstrate functionality. The data is stored in `src/data/watchlists.js`.
