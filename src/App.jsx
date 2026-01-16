import React from "react";
import { ThemeProvider, CssBaseline } from "@mui/material";
import WatchlistContainer from "./components/Watchlist/WatchlistContainer";
import { theme } from "./theme/theme";

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <WatchlistContainer />
    </ThemeProvider>
  );
}

export default App;
