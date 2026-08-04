import { useState } from 'react'
import './minefield.css'

  const countColor = {
    1: 'blue',
    2: 'green',
    3: 'red',
    4: 'darkblue',
    5: 'maroon',
    6: 'cyan',
    7: 'black',
    8: 'gray'
  }

  const rowCount = 15;
  const columnCount = 15;

function updateCellMineCount(field){
      const getMinesNearCount = (rowIndex, cellIndex) => {
      let minesNear = 0
      const [startRow, endRow, startCol, endCol] = getSurroundRange(rowIndex, cellIndex)

      for(let r = startRow; r <= endRow; r++){
        for(let c = startCol; c <= endCol; c++){
            if(field[r][c].hasMine){
              minesNear++;
            }
        }
      }
      return minesNear;
    }

   return field.map((row, rowIndex) => row.map((cell, cellIndex) => 
    !cell.hasMine ? {...cell, minesNear: getMinesNearCount(rowIndex, cellIndex), color: countColor[getMinesNearCount(rowIndex, cellIndex)]} : cell
    ));
}
  
  function getSurroundRange(rowIndex, cellIndex){
      const startRow = rowIndex > 0 ? rowIndex-1:rowIndex
      const endRow = rowIndex < rowCount-1 ? rowIndex+1:rowIndex
      const startCol = cellIndex > 0 ? cellIndex-1:cellIndex
      const endCol = cellIndex < columnCount-1 ? cellIndex+1:cellIndex

      return [startRow, endRow, startCol, endCol];
  }

  function generateMinefield(rows, columns, mines){

    const emptyCellCount = (rows * columns) - mines
    const mineCells = Array.from({ length: mines }, () => ({
      isOpen: false,
      hasMine: true,
    }));
    const emptyCells = Array.from({ length: emptyCellCount }, () => ({
      isOpen: false,
      hasMine: false,
    }));
    let allCells = mineCells.concat(emptyCells).sort(() => Math.random() - .5);

    let field = []
    for(let r = 0; r < rows; r++){
      field[r] = allCells.splice(0, columns);
    }

    return field;
    
  }

/*   function openEmptyCells(rowIndex, cellIndex, field){
    const [startRow, endRow, startCol, endCol] = getSurroundRange(rowIndex, cellIndex)      
    const zerosDiscovered = [{'r':rowIndex, 'c':cellIndex}]
    for(let r = startRow; r <= endRow; r++){
      for(let c = startCol; c <= endCol; c++){
          if(!field[r][c].hasMine && !field[r][c].isOpen){
            field[r][c].isOpen = true
              if(field[r][c].minesNear === 0){
                zerosDiscovered.push({r, c})
              }
          }
      }
    }
    return field
  } */

function Minefield(props) {

  const minefield = updateCellMineCount(generateMinefield(props.rows, props.columns, props.mines))

  const [field, setField] = useState(minefield);
  
  function openCell(rowIndex, cellIndex){
    let updatedField = field.map((row, r) => row.map((cell, c) => 
      r===rowIndex && c === cellIndex ? {...cell, isOpen: true} : cell
    ))
      const cellClicked = updatedField[rowIndex][cellIndex];

      if(!cellClicked.hasMine && cellClicked.minesNear === 0){
        const zerosDiscovered = [{'r':rowIndex, 'c':cellIndex}]
      
        const openEmptyCells = (rowIndex, cellIndex) => {
          const [startRow, endRow, startCol, endCol] = getSurroundRange(rowIndex, cellIndex)      
          for(let r = startRow; r <= endRow; r++){
            for(let c = startCol; c <= endCol; c++){
                if(!updatedField[r][c].hasMine && !updatedField[r][c].isOpen){
                  updatedField[r][c].isOpen = true
                    if(updatedField[r][c].minesNear === 0){
                      zerosDiscovered.push({r, c})
                    }
                }
            }
          }
        }
        while(zerosDiscovered.length > 0){
          let next = zerosDiscovered.pop()
          openEmptyCells(next.r, next.c)
        }
        
      }
      setField(updatedField)
  }


  return (
    <div className='mine-field'>
    {field.map((row, rowIndex) => (
      <div className='field-row' key={rowIndex}>
        {row.map((cell, cellIndex) => (
          <div className={`row-cell ${cell.isOpen?'open':'closed'}`} key={cellIndex} onClick={() => {if(!cell.isOpen)openCell(rowIndex, cellIndex)}} onContextMenu={(e) => {e.preventDefault()}}>
            {cell.isOpen && cell.hasMine && <span className='minespikes'></span>}
            {cell.isOpen && <p className={`${cell.hasMine?'mine':''}`} style={{ color: cell.color}} >{cell.minesNear>0?cell.minesNear:''}</p>}
            </div>
        ))}
      </div>
      ))}
    </div>
  )
}

export default Minefield;
