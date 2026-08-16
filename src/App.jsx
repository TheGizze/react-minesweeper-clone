import { useState, useEffect, useLayoutEffect } from 'react'
import './App.css'
import Minefield from './modules/minefield/Minefield.jsx'
import SegmentedDisplay from './modules/display/SegmentedDisplay.jsx'
import GameButton from './modules/gameButton/GameButton.jsx'
import { generateMinefield, openCell, toggleFlag, openAllMines, flagRemaingMines, chording, leftClick} from './gameLogic.js'


const beginner = {"rows": 9, "columns": 9, "mines": 10}
const intermediate = {"rows": 16, "columns": 16, "mines": 40}
const expert = {"rows": 16, "columns": 30, "mines": 99}
const dificultyLevels = {"beginner": beginner, "intermediate": intermediate, "expert": expert}

function App() {

  const [dificulty, setDificulty] = useState('intermediate')
  const [score, setScore] = useState(0);
  const [gameState, setGameState] = useState('paused')
  const [field, setField] = useState(() => generateMinefield(dificultyLevels[dificulty]));
  const [flagsLeft, setFlagsLeft] = useState(dificultyLevels[dificulty].mines)
  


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
        const result = leftClick(field,dificultyLevels[dificulty], r, c)
          setField(result.field);
          if(result.status !== gameState){
            setGameState(result.status)
          }
      }
  }

  function handleChording(r, c){
    if(gameState === "playing" || gameState === "paused"){
      const result = chording(field, r, c)
      setField(result.field)
      setGameState(result.status)
    }
  }


  function handleFlagging(r, c){
      if(gameState === "playing" || gameState === "paused"){
        const result = toggleFlag(field,r,c)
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
    setFlagsLeft(dificultyLevels[dificulty].mines)
    setField(generateMinefield(dificultyLevels[dificulty]));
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
