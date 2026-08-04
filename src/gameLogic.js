let columnCount = null;
let rowCount = null;
let mineCount = null;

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

export function generateMinefield(rows, columns, mines){
    
    rowCount = rows;
    columnCount = columns;
    mineCount = mines;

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

export function openCell(field, rowIndex, cellIndex, gameState, setGameState){
    if(gameState === "playing"){
        let updatedField = field.map((row, r) => row.map((cell, c) => 
        r===rowIndex && c === cellIndex && !cell.isFlaged? {...cell, isOpen: true} : cell
        ))
        const cellClicked = updatedField[rowIndex][cellIndex];
        if (!cellClicked.isFlaged){
            if(cellClicked.hasMine){
                setGameState("lost")
                cellClicked["hit"] = true;
                return openAllMines(updatedField)
            }
            if(!cellClicked.hasMine && cellClicked.minesNear === 0){
            updatedField = floodFill(rowIndex, cellIndex, updatedField)        
            }
            if(gameWon(updatedField) && gameState === "playing"){
                setGameState("win")
            }
            return updatedField;
        }

    }
    return field;
  }

function openAllMines(field){
    return field.map(row => row.map(cell => cell.hasMine?{...cell, isOpen: true, isFlaged: false}:cell));
}

export function flagCell(field, rowIndex, cellIndex, flagsLeft, updateFlags){
    const updatedField = field.map((row, r)=> row.map((cell, c) =>
        r === rowIndex && c === cellIndex && !cell.isOpen ?{...cell, isFlaged: !cell.isFlaged}:cell));
    const cellClicked = updatedField[rowIndex][cellIndex]
    if(cellClicked.isFlaged){
        updateFlags(flagsLeft-1)
    }
    if(!cellClicked.isFlaged && !cellClicked.isOpen){
        updateFlags(flagsLeft+1)
    }
    return updatedField
}

function gameWon(field){
    let closedCells = 0;
    field.forEach(row => {
        row.forEach(cell => {
            if(!cell.isOpen){
                closedCells++
            }
        })
    });
    if(closedCells === mineCount){
        return true;
    }
    return false;
}
