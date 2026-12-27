import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  cssVariables: true,

  palette: {
    primary: {
      main: "#5C4933",
      contrastText: "#FFFFFF",
    },
    secondary: {
      main: "#C0A486",
      contrastText: "#433021",
    },
    success: {
      main: "#788372",
    },
    background: {
      default: "#F4F0EB",
      paper: "#FFFFFF",
    },
    text: {
      primary: "#5D4938",
      secondary: "#626960",
    },
  },

  shape: {
    borderRadius: 0,
  },

  typography: {
    fontFamily: '"Manrope Variable", sans-serif',

    h1: {
      fontFamily: '"Marcellus", serif',
      fontWeight: 400,
    },
    h2: {
      fontFamily: '"Marcellus", serif',
      fontWeight: 400,
    },
    h3: {
      fontFamily: '"Marcellus", serif',
      fontWeight: 400,
    },
    h4: {
      fontFamily: '"Marcellus", serif',
      fontWeight: 400,
    },
    h5: {
      fontFamily: '"Marcellus", serif',
      fontWeight: 400,
    },
    h6: {
      fontFamily: '"Marcellus", serif',
      fontWeight: 400,
    },
    button: {
      textTransform: "none",
      fontWeight: 600,
    },
  },
});

export default theme;
