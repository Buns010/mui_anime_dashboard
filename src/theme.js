// src/theme.js
import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: {
      main: "#6D28D9", // purple-ish
    },
    secondary: {
      main: "#06B6D4", // teal-ish
    },
  },
  typography: {
    h5: { fontWeight: 600 },
  },
});

export default theme;
