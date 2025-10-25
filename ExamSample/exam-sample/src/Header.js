import { AppBar, Toolbar } from '@mui/material';
import HeaderButton from './HeaderButton';
import logo from './logo.png';
import React from 'react';

const Header = () => {
  return (
    <React.Fragment>
      <AppBar sx={{position: 'fixed', height: '80px', zIndex: '2000'}}>
        <Toolbar disableGutters sx={{
          justifyContent: 'space-between'
        }}>
          <Toolbar sx={{
            width: '80px',
            justifyContent: 'flex-start',
            height: '80px'
          }}>
            <img src={logo} alt='Smiley face logo' style={{height: '50px', width: '50px', margin: '15px'}}/>
          </Toolbar>
          <Toolbar sx={{
            columnGap: '15px',
            justifyContent: 'flex-end',
            height: '80px'
          }}>
            <HeaderButton text='Home' smallText='H' navigateLink='/' />
            <HeaderButton text='Blanko' smallText='B' navigateLink='/blanko' />
            <HeaderButton text='Slido' smallText='S' navigateLink='/slido' />
            <HeaderButton text='Tetro' smallText='T' navigateLink='/tetro' />
          </Toolbar>
        </Toolbar>
      </AppBar>
      <Toolbar sx={{height: '80px'}}/>
    </React.Fragment>
    
  )
}

export default Header