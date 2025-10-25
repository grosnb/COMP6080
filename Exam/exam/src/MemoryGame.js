import Sidebar from "./Sidebar";
import Footer from "./Footer";
import React, { useState } from 'react';
import { Button, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";

const MemoryGame = () => {
  const navigate = useNavigate();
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

  const random = (max) => {
    return Math.floor(Math.random() * max);
  }
  
  const numToLetter = (num) => {
    switch (num) {
      case 0:
        return 'A';
      case 1:
        return 'B';
      case 2:
        return 'C';
      case 3:
        return 'D';
      default:
        return null;
    }
  }
  
  let order = [];
  if (localStorage.getItem('orderNum') !== null) {
    for (let i = 0; i < Number(localStorage.getItem('orderNum')); ++i) {
      order.push(numToLetter(random(4)));
    }
  } else {
    localStorage.setItem('orderNum', 1);
    order.push(numToLetter(random(4)));
  }
  
  let curr = Array.from(order);

  const handleClick = (clicked) => {
    const expected = curr.shift();
    if (clicked === expected) {
      if (curr.length === 0 && order.length < 5) {
        localStorage.setItem('orderNum', order.length + 1);
        navigate('/memory');
      } else if (curr.length === 0 && order.length === 5) {
        alert('You have won the game!');
        localStorage.setItem('score', score - 1);
        setScore(score - 1)
        localStorage.setItem('orderNum', 1);
        navigate('/memory');
      }
    } else {
      alert('Incorrect Order! Game Over!');
      localStorage.setItem('orderNum', 1);
      navigate('/memory');
    }
  }

  return (
    <div style={{height: '100vh'}}>
      <Sidebar />
      <div style={{height: 'calc(100% - 50px)', width: width, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center'}}>
        <div style={{height: '50%', width: '100%', display: 'flex', flexDirection: 'row'}}>
          <Button style={{height: '100%', width: '25%', border: '1px solid black'}} onClick={() => handleClick('A')}>
            <Typography color='black'>
              A
            </Typography>
          </Button>
          <Button style={{height: '100%', width: '25%', border: '1px solid black'}} onClick={() => handleClick('B')}>
            <Typography color='black'>
              B
            </Typography>
          </Button>
          <Button style={{height: '100%', width: '25%', border: '1px solid black'}} onClick={() => handleClick('C')}>
            <Typography color='black'>
              C
            </Typography>
          </Button>
          <Button style={{height: '100%', width: '25%', border: '1px solid black'}} onClick={() => handleClick('D')}>
            <Typography color='black'>
              D
            </Typography>
          </Button>
        </div>
        <div style={{height: '50%', width: '100%', display: 'flex', flexDirection: 'row', justifyContent: 'center', alignItems: 'center'}}>
            {Array.from(curr).map((_, index) => (
              <div style={{height: '20px', width: '20px', backgroundColor: '#cccccc', display: 'flex', justifyContent: 'center', alignItems: 'center'}} key={index}>
                <Typography>
                  {curr[index]}
                </Typography>
              </div>
              )
            )}
          
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default MemoryGame;
