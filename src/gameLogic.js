let columnCount = null;
let rowCount = null;
let mineCount = null;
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

   return field.map((row, rowIndex) => row.map((cell, cellIndex) => {
    const minesNear = getMinesNearCount(rowIndex, cellIndex);
    return !cell.hasMine ? {...cell, minesNear, color: countColor[minesNear]} : cell}
    ));
}
  
  function getSurroundRange(rowIndex, cellIndex){
      const startRow = rowIndex > 0 ? rowIndex-1:rowIndex
      const endRow = rowIndex < rowCount-1 ? rowIndex+1:rowIndex
      const startCol = cellIndex > 0 ? cellIndex-1:cellIndex
      const endCol = cellIndex < columnCount-1 ? cellIndex+1:cellIndex

      return [startRow, endRow, startCol, endCol];
  }

export function generateMinefield(rows, columns, mines){
    rowCount = rows;
    columnCount = columns;
    mineCount = mines;
    safeCellsLeft = (rows * columns) - mines

    const emptyCellCount = (rows * columns) - mines
    const mineCells = Array.from({ length: mines }, () => ({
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
    for(let r = 0; r < rows; r++){
      field[r] = allCells.splice(0, columns);
    }

    field = updateCellMineCount(field)

    return field;
    
  }

 function floodFill(rowIndex, cellIndex, field){
        const cellsToExplore = [{'r':rowIndex, 'c':cellIndex}]
      
        const expandFromZero = (rowIndex, cellIndex) => {
          const [startRow, endRow, startCol, endCol] = getSurroundRange(rowIndex, cellIndex)      
          for(let r = startRow; r <= endRow; r++){
            for(let c = startCol; c <= endCol; c++){
                if(!field[r][c].hasMine && !field[r][c].isOpen && !field[r][c].isFlaged){
                  field[r][c].isOpen = true
                    safeCellsLeft -= 1;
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

/* export function leftClick(field, r, c){
    const cellClicked = field[r][c]
    if(!cellClicked.isOpen && !cellClicked.isFlaged){
        return openCell(field, r, c)
    }
    if(cellClicked.isOpen && cellClicked.mineCount !== 0){
        console.log("check chording")
    }
}

 */


export function leftClick(field, rowIndex, cellIndex){
        let updatedField = field.map(r => r.map(c => ({...c})))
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
      const [startRow, endRow, startCol, endCol] = getSurroundRange(r,c)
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
                    console.log(updatedField[r][c].minesNear)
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

export function flagCell(field, rowIndex, cellIndex){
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