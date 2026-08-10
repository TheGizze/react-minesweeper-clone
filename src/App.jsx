import { useState, useEffect, useLayoutEffect } from 'react'
import './App.css'
import Minefield from './modules/minefield/Minefield.jsx'
import SegmentedDisplay from './modules/display/SegmentedDisplay.jsx'
import GameButton from './modules/gameButton/GameButton.jsx'
import { generateMinefield, openCell, flagCell, openAllMines, flagRemaingMines, chording, leftClick} from './gameLogic.js'

const mines = 10
const rows = 16
const columns = 16
const newfield = generateMinefield(rows, columns, mines)
function App() {

  const [score, setScore] = useState(0);
  const [gameState, setGameState] = useState('paused')
  const [field, setField] = useState(newfield);
  const [flagsLeft, setFlagsLeft] = useState(mines)
  const [mouseButtons, setMouseButtons] = useState(0);
  const [cellClicked, setCellClicked] = useState({"row": null, "column": null });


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
    if(gameState === "win"){
      setField(flagRemaingMines(field))
      setFlagsLeft(0)
    }
  }, [gameState]);

  function handleLeftClick(r, c){
          if(gameState === "playing" || gameState === "paused"){
        const result = leftClick(field, r, c)
          setField(result.field);
          if(result.status !== gameState){
            setGameState(result.status)
          }
      }
  }

  function handleChording(r, c){
    if(gameState === "playing" || gameState === "paused"){
      const result = chording(field, r, c)
      console.log(result)
      setField(result.field)
      setGameState(result.status)
    }
  }


  function handleFlagging(r, c){
      if(gameState === "playing" || gameState === "paused"){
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
    setScore(0);
    setGameState("paused");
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
    <div className='fieldwrapper'><Minefield field={field} onLeftClick={handleLeftClick} onRightClick={handleFlagging} onChording={handleChording}/></div>
    
    </div>
  )
}

export default App
