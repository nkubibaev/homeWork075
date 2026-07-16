import { TextField, Typography, Paper } from "@mui/material";
import CipherButtons from "./CipherButtons";
import {useCipherStore} from "../store/cipherStore";

const CipherForm = () => {

    const {
        password,
        decoded,
        encoded,
        loading,
        setPassword,
        setDecoded,
        setEncoded,
        encode,
        decode,
    } = useCipherStore();

    return (
        <Paper
            elevation={5}
            sx={{
                p:4,
                mt:5,
                borderRadius:3,
            }}
        >
            <Typography
                variant="h4"
                sx={{
                    textAlign:"center",
                    mb: 3
                }}
            >
                Vigenere Cipher
            </Typography>

            <TextField
                fullWidth
                label="Password"
                value={password}
                onChange={(e)=>
                    setPassword(e.target.value)
                }
            />

            <TextField
                fullWidth
                multiline
                minRows={4}
                sx={{
                    mt:3,
                }}
                label="Decoded message"
                value={decoded}
                onChange={(e)=>
                    setDecoded(e.target.value)
                }
            />

            <CipherButtons
                encode={encode}
                decode={decode}
                disabled={!password.trim()}
                loading={loading}
            />

            <TextField
                fullWidth
                multiline
                minRows={4}
                label="Encoded message"
                value={encoded}
                onChange={(e)=>
                    setEncoded(e.target.value)
                }
            />
        </Paper>
    );
};

export default CipherForm;