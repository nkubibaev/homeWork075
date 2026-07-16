import {Button, Container, TextField} from "@mui/material";
import {useCipherStore} from "./store/cipherStore";

const App = () => {

    const {
        password,
        decoded,
        encoded,
        setPassword,
        setDecoded,
        setEncoded,
        encode,
        decode,
    } = useCipherStore();

    return (
        <Container sx={{mt:5}}>
            <TextField
                fullWidth
                label="Password"
                value={password}
                onChange={(e)=>setPassword(e.target.value)}
            />

            <TextField
                fullWidth
                multiline
                sx={{mt:2}}
                label="Decoded"
                value={decoded}
                onChange={(e)=>setDecoded(e.target.value)}
            />

            <Button sx={{mt:2}} onClick={encode}>
                Encode ↓
            </Button>

            <Button sx={{mt:2}} onClick={decode}>
                Decode ↑
            </Button>

            <TextField
                fullWidth
                multiline
                sx={{mt:2}}
                label="Encoded"
                value={encoded}
                onChange={(e)=>setEncoded(e.target.value)}
            />
        </Container>
    );
};


export default App;