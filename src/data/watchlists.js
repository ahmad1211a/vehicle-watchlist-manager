// Mock data for vehicle watchlists
export const mockWatchlists = [
  {
    id: '1',
    name: 'High Priority Vehicles',
    triggerType: 'proximity',
    cameraSites: ['Downtown Main St', 'Highway 101 North', 'Airport Terminal'],
    alertParameters: {
      proximityRadius: 500, // meters
      timeTolerance: 15, // minutes
      alertFrequency: 'immediate'
    },
    vehicleCount: 12,
    status: 'active',
    createdAt: '2024-01-15',
    lastAlert: '2024-01-20 14:30'
  },
  {
    id: '2',
    name: 'Stolen Vehicle Registry',
    triggerType: 'camera',
    cameraSites: ['Shopping Mall Entrance', 'Parking Garage A', 'City Center'],
    alertParameters: {
      confidenceThreshold: 0.85,
      timeTolerance: 30,
      alertFrequency: 'batch'
    },
    vehicleCount: 45,
    status: 'active',
    createdAt: '2024-01-10',
    lastAlert: '2024-01-20 09:15'
  },
  {
    id: '3',
    name: 'Fleet Monitoring',
    triggerType: 'proximity',
    cameraSites: ['Warehouse District', 'Distribution Center'],
    alertParameters: {
      proximityRadius: 1000,
      timeTolerance: 60,
      alertFrequency: 'hourly'
    },
    vehicleCount: 8,
    status: 'active',
    createdAt: '2024-01-05',
    lastAlert: '2024-01-19 18:45'
  },
  {
    id: '4',
    name: 'VIP Security Detail',
    triggerType: 'camera',
    cameraSites: ['Hotel Entrance', 'Conference Center', 'Private Residence'],
    alertParameters: {
      confidenceThreshold: 0.90,
      timeTolerance: 5,
      alertFrequency: 'immediate'
    },
    vehicleCount: 3,
    status: 'active',
    createdAt: '2024-01-18',
    lastAlert: '2024-01-20 16:20'
  },
  {
    id: '5',
    name: 'Traffic Violation Watch',
    triggerType: 'proximity',
    cameraSites: ['School Zone', 'Residential Area', 'Highway Patrol'],
    alertParameters: {
      proximityRadius: 200,
      timeTolerance: 10,
      alertFrequency: 'immediate'
    },
    vehicleCount: 28,
    status: 'inactive',
    createdAt: '2024-01-12',
    lastAlert: '2024-01-18 11:00'
  }
];

export const availableCameraSites = [
  'Downtown Main St',
  'Highway 101 North',
  'Airport Terminal',
  'Shopping Mall Entrance',
  'Parking Garage A',
  'City Center',
  'Warehouse District',
  'Distribution Center',
  'Hotel Entrance',
  'Conference Center',
  'Private Residence',
  'School Zone',
  'Residential Area',
  'Highway Patrol',
  'Bridge Crossing',
  'Tunnel Entrance'
];

export const triggerTypes = [
  { value: 'proximity', label: 'Proximity Based' },
  { value: 'camera', label: 'Camera Detection' },
  { value: 'time', label: 'Time Based' }
];

export const alertFrequencies = [
  { value: 'immediate', label: 'Immediate' },
  { value: 'batch', label: 'Batch (Every 15 min)' },
  { value: 'hourly', label: 'Hourly' },
  { value: 'daily', label: 'Daily Summary' }
];
