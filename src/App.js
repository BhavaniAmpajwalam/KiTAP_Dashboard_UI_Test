import './App.css';
import AppBar from './layout/Appbar';
import SideAppBar from './layout/SideAppBar';
import { Box, Grid } from '@mui/material';
import Dashboard from './components/Dashboard';
import ProjectExplorer from './layout/ProjectFolder';

function App() {
  return (
    <div className="App" style={{ backgroundColor: '#E8DDF0', height: '100%', }}>
      <Box sx={{ display: 'flex', }}>
        <SideAppBar />
        <Box sx={{ width: '100%' }}><AppBar />
          <Grid container spacing={2} sx={{ padding: 1 }}>
            <Grid size={{ md: 3 }}>
              <Box sx={{ height: '100%', width: '100%' }}>
                <ProjectExplorer />

              </Box>
            </Grid>
            <Grid size={{ md: 9 }}>
              <Dashboard />
            </Grid> </Grid>
        </Box>
      </Box>
    </div>
  );
}

export default App;
