import { useState, useLayoutEffect } from 'react'
import './App.css'
import Minefield from './modules/minefield/Minefield.jsx'
import SegmentedDisplay from './modules/display/SegmentedDisplay.jsx'
import GameButton from './modules/gameButton/GameButton.jsx'

const mines = 30
const rows = 15
const columns = 15

function App() {

  const [score, setScore] = useState(0);

  useLayoutEffect(() => {
  const interval = setInterval(() => {
    setScore(prevScore => prevScore + 1);
  }, 1000);

  return () => clearInterval(interval);
}, []);

  return(
    <div className='game'>
    <div className="controls">
          <SegmentedDisplay displayValue={mines.toString()} />
          <GameButton />
          <SegmentedDisplay displayValue={score.toString()} />
    </div>
    <div className='fieldwrapper'><Minefield rows={15} columns={15} mines={30}/></div>
    
    </div>
  )
}

export default App
