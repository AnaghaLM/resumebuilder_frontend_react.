import React from 'react'
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import { Link } from 'react-router-dom';


function Header() {
    const about="A resume builder App is an essential tool forjob seeker to create polished and effective resumes."
  return (

    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static" sx={{backgroundColor:'purple'}}>
        <Toolbar>
          <IconButton
            size="large"
            edge="start"
            color="inherit"
            aria-label="menu"
            sx={{ mr: 2 }}
          >
           <img src="https://cdn-icons-png.flaticon.com/512/14946/14946655.png" alt="" width={'50'} />
          </IconButton>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontFamily:' "Solway", serif;',  fontWeight:'bold'}}>
            <Link to={"/"} className='text-light fw-bold text-decoration-none' >ResumeBuilder</Link>
          </Typography>
          <Tooltip title={about}> <Button  sx={{ fontFamily:' "Solway", serif;',  fontWeight:'bold'}} color="inherit">ABOUT US</Button></Tooltip>
         
        </Toolbar>
      </AppBar>
    </Box>
  )
}

export default Header