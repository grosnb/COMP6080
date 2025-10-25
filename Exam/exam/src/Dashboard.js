import { Typography } from "@mui/material";
import Sidebar from "./Sidebar";
import Footer from "./Footer";
import React, { useState } from 'react';
import ResetButton from "./ResetButton";

const Dashboard = () => {
  const [width, setWidth] = useState(window.innerWidth < 800 ? 'calc(100% - 30px)' : window.innerWidth < 1400 ? 'calc(100% - 60px)' : 'calc(100% - 100px)');
  window.addEventListener('resize', () => {
    if (window.innerWidth < 800) {
      setWidth('calc(100% - 30px)');
    } else if (window.innerWidth < 1400) {
      setWidth('calc(100% - 60px)');
    } else {
      setWidth('calc(100% - 100px)');
    }
  });
  
  const [score, setScore] = useState(localStorage.getItem('score'));
  const handleReset = () => {
    const getInitialData = async () => {
      const response = await fetch('https://cgi.cse.unsw.edu.au/~cs6080/raw/data/score.json');
      return response.json();
    }
    getInitialData().then((data) => {
      localStorage.setItem('score', data.score);
      setScore(data.score);
    });
  }
  if (localStorage.getItem('score') == null) {
    handleReset();
  }

  React.useEffect(() => {
    if (score === '0') {
      alert('Congratulations!');
      handleReset();
    }
  }, [score])

  return (
    <div style={{height: '100vh'}}>
      <Sidebar />
      <div style={{height: 'calc(100% - 50px)', width: width, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center'}}>
        <Typography sx={{color: 'blue', fontSize: '2em'}}>
          Please choose an option from the sidebar.
        </Typography>
        <div style={{display: 'flex', flexDirection: 'row', columnGap: '5px'}}>
          <Typography>
            Games left to win: {score}
          </Typography>
          <ResetButton setState={setScore}/>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default Dashboard;
