import { Box, CircularProgress } from "@mui/material";

export default function Loading() {
    return (
        <Box sx={{ position: 'fixed', top: '40%', width: '100%', display: 'flex', justifyContent: 'center' }}>
            <CircularProgress />
        </Box>
    )
}