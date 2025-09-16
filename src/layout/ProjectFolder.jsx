import React from 'react';
import { Box, Typography, List, ListItem, ListItemText, Collapse, ListItemIcon, Divider } from '@mui/material';
import FolderIcon from '@mui/icons-material/Folder';
import DescriptionIcon from '@mui/icons-material/Description';
import ExpandLess from '@mui/icons-material/ExpandLess';
import ExpandMore from '@mui/icons-material/ExpandMore';

const projects = [
    { type: 'project', name: 'AUT - Ind-01', progress: '90.0%' },
    { type: 'folder', name: 'Folder_ind_01', progress: '80.0%' },
    { type: 'folder', name: 'Folder_ind_02', progress: '70.7%' },
    { type: 'project', name: 'AUT - Ind-02', progress: '90.0%' }
];

const ProjectExplorer = () => {
    const [open, setOpen] = React.useState(true);

    const handleClick = () => {
        setOpen(!open);
    };

    return (
        <Box sx={{ bgcolor: 'background.paper', p: 2 ,height:'100%'}}>
            <Typography variant="h6" gutterBottom>
                Project Explorer
            </Typography>
            <List component="nav">
                <ListItem button onClick={handleClick}>
                    <ListItemIcon>
                        <FolderIcon />
                    </ListItemIcon>
                    <ListItemText primary="RE - INDIA" />
                    {open ? <ExpandLess /> : <ExpandMore />}
                </ListItem>
                <Collapse in={open} timeout="auto" unmountOnExit>
                    <List component="div" disablePadding>
                        {projects.map((item, index) => (
                            <ListItem key={index} sx={{ pl: 4 }}>
                                <ListItemIcon>
                                    {item.type === 'folder' ? <FolderIcon /> : <DescriptionIcon />}
                                </ListItemIcon>
                                <ListItemText
                                    primary={item.name}
                                    secondary={
                                        <Typography variant="caption" color="green">
                                            {item.progress}
                                        </Typography>
                                    }
                                />
                            </ListItem>
                        ))}
                    </List>
                </Collapse>
            </List>
            <Divider />
        </Box>
    );
};

export default ProjectExplorer;
