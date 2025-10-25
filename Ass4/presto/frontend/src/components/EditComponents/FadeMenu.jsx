import * as React from 'react';
import Button from '@mui/material/Button';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Fade from '@mui/material/Fade';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

// Component that fades the menu
const FadeMenu = ({ selected, setSelected, menuItems, displayPhrase, name }) => {
  const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = (e) => {
    setAnchorEl(null);
    if (e.target.textContent) {
      setSelected(e.target.textContent);
    }
  };

  let phrase = 'Selected Type:';
  if (displayPhrase) {
    phrase = displayPhrase;
  }

  return (
    <div>
      <Button
        name={name}
        id="fade-button"
        aria-controls={open ? 'fade-menu' : undefined}
        aria-haspopup="true"
        aria-expanded={open ? 'true' : undefined}
        onClick={handleClick}
        sx={{ border: 'gray solid 1px', marginTop: '15px' }}
        startIcon={<ExpandMoreIcon />}
      >
        {phrase} {selected}
      </Button>
      <Menu
        id="fade-menu"
        MenuListProps={{
          'aria-labelledby': 'fade-button',
        }}
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        TransitionComponent={Fade}
      >
        {menuItems !== undefined
          ? (
              menuItems.map((element, index) => (
                <MenuItem name={element} key={index} onClick={handleClose}>{element}</MenuItem>
              ))
            )
          : (
              <React.Fragment>
                <MenuItem name='Text' onClick={handleClose}>Text</MenuItem>
                <MenuItem name='Image' onClick={handleClose}>Image</MenuItem>
                <MenuItem name='Video' onClick={handleClose}>Video</MenuItem>
                <MenuItem name='Code' onClick={handleClose}>Code</MenuItem>
              </React.Fragment>
            )
        }
      </Menu>
    </div>
  );
}

export default FadeMenu
