import { AppBar, Toolbar } from '@mui/material';
import SidebarButton from './SidebarButton';
import React from 'react';
import Logo from './logo.png';
import { useState } from 'react';

const Sidebar = () => {
  const [width, setWidth] = useState(window.innerWidth < 800 ? '30px' : window.innerWidth < 1400 ? '60px' : '100px');
  window.addEventListener('resize', () => {
    if (window.innerWidth < 800) {
      setWidth('30px');
    } else if (window.innerWidth < 1400) {
      setWidth('60px');
    } else {
      setWidth('100px');
    }
  });

  return (
    <React.Fragment>
      <AppBar sx={{position: 'fixed', width: {width}, height: '100vh', zIndex: '2000', backgroundColor: '#eee'}}>
        <Toolbar disableGutters sx={{
          justifyContent: 'space-between',
          flexDirection: 'column',
          rowGap: '10px'
        }}>
          { width !== '30px'
            ?
              (
                <Toolbar sx={{
                  width: {width},
                  justifyContent: 'flex-start',
                  flexDirection: 'column',
                }}>
                  <img src={Logo} style={{width: '50px', height: '50px', margin: '15px'}} alt='Logo'/>
                </Toolbar>
              )
            : (
                <></>
              )
          }
          <Toolbar sx={{
            width: {width},
            justifyContent: 'flex-end',
            flexDirection: 'column',
          }}>
            <SidebarButton text='Home' smallText='H' navigateLink='/home' />
            <SidebarButton text='Operations' smallText='Op' navigateLink='/operations' />
            <SidebarButton text='Memory' smallText='Me' navigateLink='/memory' />
            <SidebarButton text='Space' smallText='S' navigateLink='/space' />
          </Toolbar>
        </Toolbar>
      </AppBar>
    </React.Fragment>
    
  )
}

export default Sidebar