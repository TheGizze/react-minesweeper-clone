
let safeCellsLeft = null;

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

function updateCellMineCount(field){
  
      const getMinesNearCount = (rowIndex, cellIndex) => {
      let minesNear = 0
      const [startRow, endRow, startCol, endCol] = getSurroundRange(rowIndex, cellIndex, field.length, field[0].length)

      for(let r = startRow; r <= endRow; r++){
        for(let c = startCol; c <= endCol; c++){
            if(field[r][c].hasMine){
              minesNear++;
            }
        }
      }
      return minesNear;
    }

   return field.map((row, rowIndex) => row.map((cell, cellIndex) => {
    const minesNear = getMinesNearCount(rowIndex, cellIndex);
    return !cell.hasMine ? {...cell, minesNear, color: countColor[minesNear]} : cell}
    ));
}
  
  function getSurroundRange(rowIndex, cellIndex, rowCount, columnCount){
      const startRow = rowIndex > 0 ? rowIndex-1:rowIndex
      const endRow = rowIndex < rowCount-1 ? rowIndex+1:rowIndex
      const startCol = cellIndex > 0 ? cellIndex-1:cellIndex
      const endCol = cellIndex < columnCount-1 ? cellIndex+1:cellIndex

      return [startRow, endRow, startCol, endCol];
  }
/*   export function generateMinefield(field, safeRow=null, safeCell=null){
    const rowCount = field.length() + 1;
    const columnCount = field[0].length + 1;
    const mineCount = Math.round(rowCount * columnCount * mineCount);
    let safeCellsLeft = (rows * columns) - mines */
export function generateMinefield(dificulty, safeRow=null, safeCell=null){
    
    safeCellsLeft = (dificulty.rows * dificulty.columns) - dificulty.mines

    const emptyCellCount = (dificulty.rows * dificulty.columns) - dificulty.mines
    const mineCells = Array.from({ length: dificulty.mines }, () => ({
      isOpen: false,
      isFlaged: false,
      hasMine: true,
    }));
    const emptyCells = Array.from({ length: emptyCellCount }, () => ({
      isOpen: false,
      isFlaged: false,
      hasMine: false,
    }));
    let allCells = mineCells.concat(emptyCells).sort(() => Math.random() - .5);
    let field = []
    for(let r = 0; r < dificulty.rows; r++){
      field[r] = allCells.splice(0, dificulty.columns);

    }
    
    if(safeRow && safeCell){
      while(field[safeRow][safeCell].hasMine){
        field.sort(() => Math.random() - .5);
      }
    }

    field = updateCellMineCount(field)

    return field;
    
  }

 function floodFill(rowIndex, cellIndex, field){
        const cellsToExplore = [{'r':rowIndex, 'c':cellIndex}]
      
        const expandFromZero = (rowIndex, cellIndex) => {
          const [startRow, endRow, startCol, endCol] = getSurroundRange(rowIndex, cellIndex, field.length, field[0].length)      
          for(let r = startRow; r <= endRow; r++){
            for(let c = startCol; c <= endCol; c++){
                if(!field[r][c].hasMine && !field[r][c].isOpen && !field[r][c].isFlaged){
                  openCell(field[r][c])
                    if(field[r][c].minesNear === 0){
                      cellsToExplore.push({r, c})
                    }
                }
            }
          }
        }
        while(cellsToExplore.length > 0){
          let next = cellsToExplore.pop()
          expandFromZero(next.r, next.c)
        }
        return field
      }

export function openCell(cell){
      cell.isOpen = true;
      if (!cell.hasMine){
        safeCellsLeft--;
      }
      if (cell.hasMine){
        cell.hit = true;
      }
  }

export function leftClick(field, dificulty ,rowIndex, cellIndex){
  console.log("left click fired")
        let updatedField = field.map(r => r.map(c => ({...c})))
        const rowCount = field.length;
        const columnCount = field[0].length
        if(safeCellsLeft === (rowCount * columnCount) - dificulty.mines){
          updatedField = generateMinefield(dificulty, rowIndex, cellIndex)
        }
        let cellClicked = updatedField[rowIndex][cellIndex];
        if(!cellClicked.isFlaged && !cellClicked.isOpen){
          openCell(cellClicked)
          if(!cellClicked.hasMine && cellClicked.minesNear === 0 ){
            updatedField = floodFill(rowIndex, cellIndex, updatedField)        
            }
          if(cellClicked.hit){
            return {"field": updatedField, "status": "lost"}
          }
          if(safeCellsLeft === 0){
            return {"field": updatedField, "status": "win"}
            }
          return {"field": updatedField, "status": "playing"}
        }            
  }


export function chording(field,r,c){
      let updatedField = field.map(r => r.map(c => ({...c})))
      let cellClicked = updatedField[r][c]
      const [startRow, endRow, startCol, endCol] = getSurroundRange(r,c,field.length, field[0].length)
      let flagCount = 0
      let mineHit = false;
      for(let r = startRow; r <= endRow; r++){
        for(let c = startCol; c <= endCol; c++){
            if(updatedField[r][c].isFlaged){
               flagCount++;
            }
          }
      }
        
      if(flagCount === cellClicked.minesNear){
           for(let r = startRow; r <= endRow; r++){
              for(let c = startCol; c <= endCol; c++){
                  if(!updatedField[r][c].isFlaged && !updatedField[r][c].isOpen){
                    openCell(updatedField[r][c])
                    if(updatedField[r][c].hasMine){
                      mineHit = true;
                    }
                  }
                  if(updatedField[r][c].minesNear == 0){
                    updatedField = floodFill(r,c,updatedField)
                  }
              }
            }
      }

    if(mineHit){
      return {"field": updatedField, "status": "lost"}
    }
    if(safeCellsLeft == 0){
      return {"field": updatedField, "status": "win"}
    }

    return {"field": updatedField, "status": "playing"}

}

export function openAllMines(field){
    return field.map(row => row.map(cell => cell.hasMine?{...cell, isOpen: true, isFlaged: false}:cell));
}

export function toggleFlag(field, rowIndex, cellIndex){
    const updatedField = field.map((row, r)=> row.map((cell, c) =>
        r === rowIndex && c === cellIndex && !cell.isOpen ?{...cell, isFlaged: !cell.isFlaged}:cell));
    const cellClicked = updatedField[rowIndex][cellIndex]
    if(cellClicked.isFlaged && !cellClicked.isOpen){
        return {"field": updatedField, "isFlagged": true}
    }
    if(!cellClicked.isFlaged && !cellClicked.isOpen){
         return {"field": updatedField, "isFlagged": false}
    }
    return {"field": updatedField, "isFlagged": null}
}

export function flagRemaingMines(field){
    return field.map(row => row.map(cell => cell.hasMine?{...cell, isFlaged: true}:cell));
}