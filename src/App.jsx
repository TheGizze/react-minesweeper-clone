import { useState, useLayoutEffect } from 'react'
import './App.css'
import Minefield from './modules/minefield/Minefield.jsx'
import SegmentedDisplay from './modules/display/SegmentedDisplay.jsx'
import GameButton from './modules/gameButton/GameButton.jsx'
import { generateMinefield, openCell, flagCell} from './gameLogic.js'

const mines = 30
const rows = 15
const columns = 15

function App() {

  const [score, setScore] = useState(0);
  const [gameState, setGameState] = useState('playing')
  const [field, setField] = useState(generateMinefield(rows, columns, mines));
  const [flagsLeft, setFlagsLeft] = useState(mines)

  useLayoutEffect(() => {
    const interval = setInterval(() => {
      if(gameState === "playing"){
        setScore(prevScore => prevScore + 1);
      }
      if(gameState === "lost"){

      }
    }, 1000);
    return () => clearInterval(interval);
  }, [gameState]);

  function handleOpenCell(r, c) {
      setField(prev => openCell(prev, r, c, gameState, setGameState));
  }
  
  function handleFlagging(r, c){
      if(gameState !== "lost"){
        setField(prev => flagCell(prev, r, c, flagsLeft, setFlagsLeft));
      }
  }

  function resetGame(){
    console.log("reset")
    setScore(0);
    setGameState("playing");
    setFlagsLeft(mines)
    setField(generateMinefield(rows, columns, mines));
  }

  return(
    <div className='game'>
    <div className="controls">
          <SegmentedDisplay displayValue={flagsLeft.toString()} />
          <GameButton gameState={gameState} onButtonClick={resetGame} />
          <SegmentedDisplay displayValue={score.toString()} />
    </div>
    <div className='fieldwrapper'><Minefield field={field} onOpenCell={handleOpenCell} onRightClick={handleFlagging}/></div>
    
    </div>
  )
}

export default App
