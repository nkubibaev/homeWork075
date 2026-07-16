import { Box, IconButton, CircularProgress } from "@mui/material";
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import ArrowUpwardIcon from "@mui/icons-material/ArrowUpward";

interface Props {
    encode: () => void;
    decode: () => void;
    disabled: boolean;
    loading: boolean;
}

const CipherButtons = ({ encode,decode,disabled,loading }: Props) => {

    return (
        <Box
            sx={{
                display:"flex",
                justifyContent:"center",
                gap: 2,
                my: 2
            }}
        >
            <IconButton
                color="primary"
                onClick={encode}
                disabled={disabled || loading}
            >
                {
                    loading
                        ?
                        <CircularProgress size={25}/>
                        :
                        <ArrowDownwardIcon/>
                }
            </IconButton>

            <IconButton
                color="secondary"
                onClick={decode}
                disabled={disabled || loading}
            >
                <ArrowUpwardIcon/>
            </IconButton>
        </Box>
    );
};

export default CipherButtons;