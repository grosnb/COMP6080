import { Button, Typography } from "@mui/material"
import { useNavigate } from "react-router-dom"
import { useState } from 'react';

const HeaderButton = ({text, smallText, navigateLink}) => {
  const navigate = useNavigate();
  const [viewportWidth, setViewportWidth] = useState(window.innerWidth);
  const handleResize = () => {
    setViewportWidth(window.innerWidth);
  }
  window.addEventListener('resize', handleResize);
  const handleClick = () => {
    navigate(navigateLink);
  }

  return (
    <Button onClick={handleClick} sx={{
      border: '1px solid white'
    }}>
      {viewportWidth > 800
        ? 
          (
            <Typography color='white'>
              {text}
            </Typography>
          )
        : (
            <Typography color='white'>
              {smallText}
            </Typography>
          )
      }
    </Button>
  )
}

export default HeaderButton;
