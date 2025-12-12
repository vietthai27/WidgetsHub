import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import FootBallTableSelect from "../../Components/FootballTable/FootBallTableSelect";
import FootBallTableData from "../../Components/FootballTable/FootBallTableData";

export default function FootballTablePage() {

    return (
        <Box sx={{ p: 2, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
            <Typography variant="h4">Football Table</Typography>
            <FootBallTableSelect/>
            <FootBallTableData/>
        </Box>
    )
}
