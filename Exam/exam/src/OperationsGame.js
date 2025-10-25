import Sidebar from "./Sidebar";
import Footer from "./Footer";
import React, { useState } from 'react';
import { Button, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";

const OperationsGame = () => {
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

  const numToOperation = (num) => {
    switch (num) {
      case 0:
        return '+';
      case 1:
        return '-';
      case 2:
        return 'x';
      case 3:
        return '÷';
      default:
        return null;
    }
  }

  const executeOperation = (first, second, operation) => {
    switch (operation) {
      case '+':
        return first + second;
      case '-':
        return first - second;
      case 'x':
        return first * second;
      case '÷':
        return first / second;
      default:
        return null;
    }
  }

  const firstNumber = random(100);
  const operation = numToOperation(random(4));
  const secondNumber = random(100);
  const result = executeOperation(firstNumber, secondNumber, operation);
  const handleClick = (clicked) => {
    if (clicked === operation) {
      alert('You have won the game!');
      localStorage.setItem('score', score - 1);
      setScore(score - 1)
      navigate('/operations');
    } else {
      alert('Incorrect answer!');
    }
  }

  return (
    <div style={{height: '100vh'}}>
      <Sidebar />
      <div style={{height: 'calc(100% - 50px)', width: width, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center'}}>
        <div style={{height: '100px', width: '100%', backgroundColor: 'rgb(200,255,255)', display: 'flex', flexDirection: 'row', justifyContent: 'space-evenly'}}>
          <div style={{height: '100px', width: '20%', display: 'flex', justifyContent: 'center', alignItems: 'center'}}>
            {firstNumber}
          </div>
          <div style={{height: '100px', width: '20%', display: 'flex', flexDirection: 'row', justifyContent: 'center', alignItems: 'center', flexWrap: 'wrap'}}>
            <Button sx={{
              border: '1px solid black',
              width: '50px',
              minWidth: '50px',
              height: '25px',
              minHeight: '20px'
            }} onClick={() => handleClick('+')}>
              <Typography color='black' fontSize='1em'>
                +
              </Typography>
            </Button>
            <Button sx={{
              border: '1px solid black',
              width: '50px',
              minWidth: '50px',
              height: '25px',
              minHeight: '20px'
            }} onClick={() => handleClick('-')}>
              <Typography color='black' fontSize='1em'>
                -
              </Typography>
            </Button>
            <Button sx={{
              border: '1px solid black',
              width: '50px',
              minWidth: '50px',
              height: '25px',
              minHeight: '20px'
            }} onClick={() => handleClick('x')}>
              <Typography color='black' fontSize='1em'>
                x
              </Typography>
            </Button>
            <Button sx={{
              border: '1px solid black',
              width: '50px',
              minWidth: '50px',
              height: '25px',
              minHeight: '20px'
            }} onClick={() => handleClick('÷')}>
              <Typography color='black' fontSize='1em'>
                ÷
              </Typography>
            </Button>
          </div>
          <div style={{height: '100px', width: '20%', display: 'flex', justifyContent: 'center', alignItems: 'center'}}>
            {secondNumber}
          </div>
          <div style={{height: '100px', width: '20%', display: 'flex', justifyContent: 'center', alignItems: 'center'}}>
            =
          </div>
          <div style={{height: '100px', width: '20%', display: 'flex', justifyContent: 'center', alignItems: 'center'}}>
            {result}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default OperationsGame;
