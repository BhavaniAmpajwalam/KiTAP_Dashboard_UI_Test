import { Box, ListItemIcon } from '@mui/material'
import DashboardIcon from '@mui/icons-material/Dashboard';
import SettingsIcon from '@mui/icons-material/Settings';
import SwitchAccountIcon from '@mui/icons-material/SwitchAccount';
import FindInPageIcon from '@mui/icons-material/FindInPage';

const SideAppBar = () => {
    const barItems = [{ id: 1, icon: <DashboardIcon />, path: '', label: '' }, { id: 2, icon: <FindInPageIcon />, path: '/notfound', label: 'Find reports' }, { id: 3, icon: <SettingsIcon />, path:  '/notfound', label: 'Settings' }, { id: 4, icon: <SwitchAccountIcon />, path:  '/notfound', label: 'Admin' },]
    return (
        <Box sx={{ height: 'auto', width: '8%', backgroundColor: 'white' }}>
            <img src='/image.png' width={100} height={100} loading='lazy' alt='logo' />
            <Box sx={{ display: 'grid' }}>
                {barItems.map((item) => {
                    const isActive = '' === item.path;
                    return( <ListItemIcon sx={{ justifyContent: 'center', backgroundImage: isActive ?  'linear-gradient(152deg,rgba(185, 144, 239, 1) 29%, rgba(142, 186, 230, 1) 79%)' : 'transparent',padding:2 }}>{item.icon}</ListItemIcon>)
                })}

            </Box>
            

        </Box>
    )
}
export default SideAppBar;