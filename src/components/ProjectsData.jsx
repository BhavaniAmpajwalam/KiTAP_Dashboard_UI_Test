import {  Grid, Card, CardContent, Typography, Box, Stack,  } from '@mui/material';
import AssignmentIcon from '@mui/icons-material/Assignment';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';
import HelpOutlineIcon from '@mui/icons-material/HelpOutline';
import InsertDriveFileIcon from '@mui/icons-material/InsertDriveFile';

function ProjectData(props) {
    const { projectsDataOverview } = props;
    return (
        <Grid container spacing={2} >
            {projectsDataOverview.map((project) => (
                <Grid size={{ md: 6 }} key={project.name}>
                    <Card elevation={3} >
                        <CardContent>
                            {/* Header */}
                            <Stack direction="row" alignItems="center" spacing={1} mb={3}>
                                <InsertDriveFileIcon />
                                <Typography variant="h6">AUT - Ind-01</Typography>
                            </Stack>

                            {/* Status indicators */}
                            <Grid container spacing={2} mb={3}>
                                <Grid size={{ md: 6 }}>
                                    <Box sx={{
                                        backgroundColor: '#e0f2f1',
                                        borderRadius: '20px',
                                        textAlign: 'center',
                                        py: 1
                                    }}>
                                        <Typography variant="caption">200% Coverage</Typography>
                                    </Box>
                                    <Typography variant="body2" mb={1}>Test Creation</Typography>
                                    <Box sx={{ display: 'flex', alignItems: 'center' ,backgroundColor:'#E8BDF0', border:'1px solid #B76EC4',borderRadius:'5px',}}>
                                        <AssignmentIcon color="primary" />

                                        <Typography variant="body2">Planned Test Cases</Typography>
                                        <Typography variant="body1" fontWeight={'bold'}>125</Typography> </Box>

                                    <Box sx={{ display: 'flex', alignItems: 'center' ,backgroundColor:'#E8BDF0', border:'1px solid #B76EC4',borderRadius:'5px',mt:4,}}>
                                        <AssignmentIcon color="primary" />

                                        <Typography variant="body2">Authored Test Cases</Typography>
                                        <Typography variant="body1">250</Typography>
                                    </Box>


                                </Grid>
                                <Grid size={{ md: 6 }}>
                                    <Box sx={{
                                        backgroundColor: '#f1f8e9',
                                        borderRadius: '20px',
                                        textAlign: 'center',
                                        py: 1
                                    }}>
                                        <Typography variant="caption" color="success.main">87.5% Success</Typography>
                                        

                                    </Box>
                                    <Typography variant="subtitle1" mb={1}>Test Execution</Typography>
                                    <Box sx={{display:'flex',}}>
                                        <Box sx={{
                                            textAlign: 'center',
                                            p: 1,
                                            borderRadius: 2,
                                            backgroundColor: '#e8f5e9',
                                            mr:0.5
                                            
                                        }}>
                                            <CheckCircleIcon color="success" />
                                            <Typography variant="body2">Passed</Typography>
                                            <Typography variant="body2">05</Typography>
                                        </Box>
                                            <Box sx={{
                                                textAlign: 'center',
                                                p: 1,
                                                borderRadius: 2,
                                                backgroundColor: '#ffebee',
                                                mr:0.5
                                            }}>
                                                <CancelIcon color="error" />
                                                <Typography variant="body2">Failed</Typography>
                                                <Typography variant="body2">05</Typography>
                                            </Box>
                                            <Box sx={{
                                                textAlign: 'center',
                                                p: 1,
                                                borderRadius: 2,
                                                backgroundColor: '#f3e5f5',
                                                mr:0.5
                                            }}>
                                                <HelpOutlineIcon color="disabled" />
                                                <Typography variant="body2">Not Exe</Typography>
                                                <Typography variant="body2">10</Typography>
                                            </Box> </Box>
                                </Grid>
                            </Grid>

                        </CardContent>
                    </Card>
                </Grid>

            ))}
        </Grid>
    );
}

export default ProjectData;
