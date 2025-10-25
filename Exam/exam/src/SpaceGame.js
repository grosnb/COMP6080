import Sidebar from "./Sidebar";
import Footer from "./Footer";
import React, { useState } from 'react';
import { Grid } from "@mui/material";

const SpaceGame = () => {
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
    if (score === 0) {
      alert('Congratulations!');
      handleReset();
    }
  }, [score])
  const invaders = [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1];
  return (
    <div style={{height: '100vh'}}>
      <Sidebar />
      <div style={{height: 'calc(100% - 50px)', width: width, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center'}}>
        <div style={{height: '500px', width: '500px', border: '1px solid black'}}>
          <div style={{height: '10px', width: '10px', background: 'red', position: 'relative', top: '490px'}} />
          
            <Grid container spacing={{ xs: 1, sm: 1, md: 1 }} columns={{ xs: 10, sm: 10, md: 10 }}>
              {Array.from(invaders).map((_, index) => (
                <Grid item xs={1} sm={1} md={1} key={index}>
                  <div style={{display: 'flex', flexDirection: 'row', justifyContent: 'center'}}>
                    <div style={{height: '20px', width: '20px', background: 'black'}}/>
                  </div>
                </Grid>
              ))}
            </Grid>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default SpaceGame;
