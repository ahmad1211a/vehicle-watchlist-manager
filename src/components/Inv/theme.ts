import type {} from '@mui/x-data-grid-premium/themeAugmentation';
import { createTheme } from '@mui/material/styles';
import { grey, blueGrey } from '@mui/material/colors';

export const inventoryTheme = createTheme({
  typography: {
    fontFamily: '"Inter", sans-serif',
  },
  components: {
    MuiDataGrid: {
      styleOverrides: {
        root: {
          fontFamily: '"Inter", sans-serif',
        },
        cell: {
          display: 'flex',
          alignItems: 'center',
          fontSize: '0.875rem',
          '&:focus, &:focus-within': {
            outline: 'none',
          },
        },
        columnHeaders: {
          backgroundColor: blueGrey[50], // تلوين الهيدر
        },
        toolbarContainer: {
          backgroundColor: grey[50],
        },
        footerContainer: {
          backgroundColor: grey[50],
        },
      },
    },
  },
});
