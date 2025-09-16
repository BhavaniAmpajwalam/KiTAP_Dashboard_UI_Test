import { useState,  } from 'react';
import { Container, Grid, Card, CardContent, Stack, Typography, Avatar, Box, Button } from '@mui/material';
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, CartesianGrid, ResponsiveContainer } from 'recharts';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import AssignmentIcon from '@mui/icons-material/Assignment';
import DescriptionIcon from '@mui/icons-material/Description';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';
import HelpOutlineIcon from '@mui/icons-material/HelpOutline';

const Breakdown = ({ items }) => (
    <Stack direction="row" spacing={1} justifyContent="center">
        {items.map((item, index) => (
            <Box key={index} sx={{
                width: 30,
                height: 30,
                backgroundColor: '#f0f0f0',
                borderRadius: '20%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '0.75rem'
            }}>
                {item}
            </Box>
        ))}
    </Stack>
);

function CustomTabPanel(props) {
    const { children, value, index, ...other } = props;
    return (
        <div
            role="tabpanel"
            hidden={value !== index}
            id={`simple-tabpanel-${index}`}
            aria-labelledby={`simple-tab-${index}`}
            {...other}
        >
            {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
        </div>
    );
}

function TestDataAnalytics(props) {
    const { data } = props;
    const [selectedDate, setSelectedDate] = useState(data.length > 0 ? data[0].date : '');

    const selectedData = selectedDate === ''? data[0] : data.find(item => item.date === selectedDate);

    // Calculate totals
    const planned = selectedData ? Object.values(selectedData.testCreation.plannedTestCases).reduce((a, b) => a + b, 0) : 0;
    const authored = selectedData ? Object.values(selectedData.testCreation.authoredTestCases).reduce((a, b) => a + b, 0) : 0;
    const passed = selectedData ? Object.values(selectedData.testExecution.passed).reduce((a, b) => a + b, 0) : 0;
    const failed = selectedData ? Object.values(selectedData.testExecution.failed).reduce((a, b) => a + b, 0) : 0;
    const notExecuted = selectedData ? Object.values(selectedData.testExecution.notExecuted).reduce((a, b) => a + b, 0) : 0;

    return (
        <Container maxWidth="md" sx={{ mt: 4 }}>
            <Tabs value={0} aria-label="overview tab">
                <Tab label="Overview" sx={{ width: '100%', textTransform: 'capitalize', '& .css-1qltlow-MuiTabs-indicator': { width: '100% !important' } }} />
            </Tabs>
            <CustomTabPanel value={0} index={0}>
                <Box sx={{ mb: 2 }}>
                    <Stack direction="row" spacing={1} justifyContent="center">
                        {data.map((item, index) => (
                            <Button
                                key={index}
                                variant={item.date === selectedDate  ? "contained" : "outlined"}
                                onClick={() => setSelectedDate(item.date)}
                            >
                                {item.date}
                            </Button>
                        ))}
                    </Stack>
                </Box>

                <Grid container spacing={2}>
                    <Grid size={{md:5}}>
                        <Card elevation={3}>
                            <CardContent>
                                <Typography variant="h6" textAlign={'center'}>Test Creation</Typography>
                                <Stack direction="row" justifyContent="space-between" mb={2}>
                                    <Box textAlign="center">
                                        <Avatar sx={{ bgcolor: 'green', mx: 'auto' }}>
                                            <AssignmentIcon />
                                        </Avatar>
                                        <Typography variant="h5">{planned}</Typography>
                                        <Typography variant="subtitle2">Planned Test cases</Typography>
                                        <Breakdown items={Object.values(selectedData?.testCreation.plannedTestCases || {})} />
                                    </Box>
                                    <Box textAlign="center">
                                        <Avatar sx={{ bgcolor: 'pink', mx: 'auto' }}>
                                            <DescriptionIcon />
                                        </Avatar>
                                        <Typography variant="h5">{authored}</Typography>
                                        <Typography variant="subtitle2">Authored Test cases</Typography>
                                        <Breakdown items={Object.values(selectedData?.testCreation.authoredTestCases || {})} />
                                    </Box>
                                </Stack>
                            </CardContent>
                        </Card>
                    </Grid>
                    <Grid size={{md:7}}>
                        <Card elevation={3}>
                            <CardContent>
                                <Typography variant="h6" textAlign={'center'}>Test Execution</Typography>
                                <Stack direction="row" justifyContent="space-between" mb={2}>
                                    <Box textAlign="center">
                                        <Avatar sx={{ bgcolor: 'green', mx: 'auto' }}>
                                            <CheckCircleIcon />
                                        </Avatar>
                                        <Typography variant="h5">{passed}</Typography>
                                        <Typography variant="subtitle2">Passed</Typography>
                                        <Breakdown items={Object.values(selectedData?.testExecution.passed || {})} />
                                    </Box>
                                    <Box textAlign="center">
                                        <Avatar sx={{ bgcolor: 'red', mx: 'auto' }}>
                                            <CancelIcon />
                                        </Avatar>
                                        <Typography variant="h5">{failed}</Typography>
                                        <Typography variant="subtitle2">Failed</Typography>
                                        <Breakdown items={Object.values(selectedData?.testExecution.failed || {})} />
                                    </Box>
                                    <Box textAlign="center">
                                        <Avatar sx={{ bgcolor: 'grey', mx: 'auto' }}>
                                            <HelpOutlineIcon />
                                        </Avatar>
                                        <Typography variant="h5">{notExecuted}</Typography>
                                        <Typography variant="subtitle2">Not Executed</Typography>
                                        <Breakdown items={Object.values(selectedData?.testExecution.notExecuted || {})} />
                                    </Box>
                                </Stack>
                            </CardContent>
                        </Card>
                    </Grid>
                </Grid>

                <Box mt={4}>
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={data}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="date" />
                            <YAxis />
                            <Tooltip />
                            <Legend />
                            <Bar dataKey="testCreation.plannedTestCases.Web" fill="#64A4B3" name="Planned Web" />
                            <Bar dataKey="testCreation.plannedTestCases.SAP" fill="#A6E079" name="Planned SAP" />
                            <Bar dataKey="testCreation.plannedTestCases.Salesforce" fill="#E079AE" name="Planned Salesforce" />
                        </BarChart>
                    </ResponsiveContainer>
                </Box>
            </CustomTabPanel>
        </Container>
    );
}

export default TestDataAnalytics;
