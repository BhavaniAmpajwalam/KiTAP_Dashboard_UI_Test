import {
  Box,
  Typography,
  Button,
  MenuItem,
  Select,
  FormControl,TextField,
  Paper,
} from '@mui/material';
import FolderIcon from '@mui/icons-material/Folder';
import { LocalizationProvider, DatePicker } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';

const ProjectSummary = (props) => {
    const {fromDate, setFromDate, toDate, setToDate,setFilterFlag} =props
   
  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
    <Paper
      elevation={2}
      sx={{
        display: 'grid',
        alignItems: 'center',
        justifyContent: 'space-between',
        p: 2,
        borderRadius: 2,
        background: 'white',
        mt: 2,
        boxShadow: '0px 2px 10px rgba(0,0,0,0.05)',
      }}
    >
      {/* Left Section */}
      <Box display="flex" alignItems="center" justifyContent="space-between" gap={2}>
        {/* Folder Icon + Label */}
        <Box display="flex" alignItems="center" gap={1}>
          <FolderIcon color="warning" />
          <Typography variant="subtitle1" fontWeight="bold">
            RE - INDIA
          </Typography>
        

        {/* Dropdown */}
        <FormControl size="small">
          <Select defaultValue="all" variant="outlined">
            <MenuItem value="all">All Project Types</MenuItem>
            {/* Add more options as needed */}
          </Select>
        </FormControl> </Box>          
      </Box>
      <Box sx={{m:2,justifyContent:'space-between',alignItems:'center',display:'flex'}}><DatePicker 
              label="From Date"
              value={fromDate}
              onChange={(newValue) => setFromDate(newValue)}
              renderInput={(params) => <TextField size='small' {...params} fullWidth />}
            />     
        <DatePicker
              label="To Date"
              value={toDate}
              onChange={(newValue) => setToDate(newValue)}
              renderInput={(params) => <TextField size='small' {...params} fullWidth />}
            />

        <Button variant="contained" onClick={()=>setFilterFlag(true)} >
              Filter
            </Button> </Box>
       <Box>
        {/* Project Details */}
        <Typography variant="body2" sx={{ ml: 2 }}>
          No. of Projects :{' '}
          <Typography component="span" color="primary" fontWeight="bold">
            4
          </Typography>{' '}
          &nbsp; &nbsp;
          Total No. of Sub-folders :
          <Typography component="span" color="primary" fontWeight="bold">
            02
          </Typography>{' '}
          &nbsp; &nbsp;
          Total No. of Testcases :
          <Typography component="span" color="primary" fontWeight="bold">
            900
          </Typography>{' '}
          <Typography component="span" variant="caption" color="text.secondary">
            (Collection of all test cases from subfolders)
          </Typography>
        </Typography> </Box>
    </Paper></LocalizationProvider>
  );
};

export default ProjectSummary;
