import {Container, Typography} from "@mui/material";

const App = () => {
  return (
      <Container maxWidth="lg" sx={{mt: 5}}>
        <Typography variant="h4" sx={{ textAlign: "center" }} >
          Vigenere Cipher
        </Typography>
      </Container>
  );
};

export default App;