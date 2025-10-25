import { Button, Typography } from "@mui/material"
import { useNavigate } from "react-router-dom"
import { useState } from 'react';

const SidebarButton = ({text, smallText, navigateLink}) => {
  const navigate = useNavigate();
  const [viewportWidth, setViewportWidth] = useState(window.innerWidth);
  const [buttonWidth, setButtonWidth] = useState('80px');
  const handleResize = () => {
    setViewportWidth(window.innerWidth);
    if (window.innerWidth < 800) {
      setButtonWidth('80px');
    } else if (window.innerWidth < 1400) {
      setButtonWidth('50px');
    } else {
      setButtonWidth('20px');
    }
  }
  window.addEventListener('resize', handleResize);
  const handleClick = () => {
    navigate(navigateLink);
  }

  return (
    <Button onClick={handleClick} sx={{
      border: '1px solid black',
      width: {buttonWidth},
      minWidth: '20px'
    }}>
      {viewportWidth < 1400
        ? 
          (
            <Typography color='black' fontSize='0.8em'>
              {smallText}
            </Typography>
          )
        : (
            <Typography color='black' fontSize='0.8em'>
              {text}
            </Typography>
          )
      }
    </Button>
  )
}

export default SidebarButton;
