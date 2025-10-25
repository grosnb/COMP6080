import { Button, Typography } from "@mui/material"

const ResetButton = ({setState}) => {
  const handleClick = () => {
    const getInitialData = async () => {
      const response = await fetch('https://cgi.cse.unsw.edu.au/~cs6080/raw/data/score.json');
      return response.json();
    }
    getInitialData().then((data) => {
      localStorage.setItem('score', data.score);
      setState(data.score);
    });
  }

  return (
    <Button onClick={handleClick} sx={{
      border: '1px solid black',
      width: '50px',
      minWidth: '50px',
      height: '25px',
      minHeight: '20px'
    }}>
      <Typography fontSize='0.8em' color='black'>
        Reset
      </Typography>
    </Button>
  )
}

export default ResetButton;
