import { useState, useLayoutEffect } from 'react'
import './App.css'
import Minefield from './modules/minefield/Minefield.jsx'
import SegmentedDisplay from './modules/display/SegmentedDisplay.jsx'
import GameButton from './modules/gameButton/GameButton.jsx'
import { generateMinefield, openCell} from './gameLogic.js'

const mines = 30
const rows = 15
const columns = 15

function App() {

  const [score, setScore] = useState(0);
  const [gameEnded, setGameEnded] = useState(false)
  const [field, setField] = useState(generateMinefield(rows, columns, mines));

  useLayoutEffect(() => {
    const interval = setInterval(() => { 
      setScore(prevScore => prevScore + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  function handleOpenCell(r, c) {
      setField(prev => openCell(prev, r, c));
  }

  return(
    <div className='game'>
    <div className="controls">
          <SegmentedDisplay displayValue={mines.toString()} />
          <GameButton />
          <SegmentedDisplay displayValue={score.toString()} />
    </div>
    <div className='fieldwrapper'><Minefield field={field} onOpenCell={handleOpenCell}/></div>
    
    </div>
  )
}

export default App
