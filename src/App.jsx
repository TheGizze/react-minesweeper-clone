import { useState, useEffect, useLayoutEffect } from 'react'
import './App.css'
import Minefield from './modules/minefield/Minefield.jsx'
import SegmentedDisplay from './modules/display/SegmentedDisplay.jsx'
import GameButton from './modules/gameButton/GameButton.jsx'
import { generateMinefield, openCell, flagCell, openAllMines, flagRemaingMines} from './gameLogic.js'

const mines = 2
const rows = 16
const columns = 16
const newfield = generateMinefield(rows, columns, mines)
function App() {

  const [score, setScore] = useState(0);
  const [gameState, setGameState] = useState('playing')
  const [field, setField] = useState(newfield);
  const [flagsLeft, setFlagsLeft] = useState(mines)


  useLayoutEffect(() => {
    const interval = setInterval(() => {
      if(gameState === "playing"){
        setScore(prevScore => prevScore + 1);
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [gameState]);

  useEffect(() => {
    if(gameState === "lost"){
      setField(openAllMines(field))
    }
    if(gameState === "won"){
      setField(flagRemaingMines(field))
    }
  }, [gameState]);

  function handleOpenCell(r, c) {
      if(gameState === "playing"){
        const result = openCell(field, r, c)
        setField(result.field);
        if(result.status !== gameState){
          setGameState(result.status)
        }
      }
  }
  
  function handleFlagging(r, c){
      if(gameState === "playing"){
        const result = flagCell(field,r,c)
        setField(result.field);
        if(result.isFlagged !== null){
          if(result.isFlagged){
            setFlagsLeft(flagsLeft - 1)
          }
          if(!result.isFlagged){
            setFlagsLeft(flagsLeft + 1)
          }
        }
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
