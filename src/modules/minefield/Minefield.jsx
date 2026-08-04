import { useState } from 'react'
import './minefield.css'


function Minefield({field, onOpenCell, onRightClick}) {
  
  return (
    <div className='mine-field'>
    {field.map((row, rowIndex) => (
      <div className='field-row' key={rowIndex}>
        {row.map((cell, cellIndex) => (
          <div className={`row-cell ${cell.isOpen?'open':'closed'}`} style={{backgroundColor: cell.hit? 'red': ''}} key={cellIndex} onClick={() => {if(!cell.isOpen)onOpenCell(rowIndex, cellIndex)}} onContextMenu={(e) => {e.preventDefault(); onRightClick(rowIndex, cellIndex);}}>
            {cell.isOpen && cell.hasMine && <span className='minespikes'></span>}
            {cell.isOpen && <p className={`${cell.hasMine?'mine':''}`} style={{ color: cell.color}} >{cell.minesNear>0?cell.minesNear:''}</p>}
            {cell.isFlaged && <div className='flaged'></div>}
            </div>
        ))}
      </div>
      ))}
    </div>
  )
}

export default Minefield;
