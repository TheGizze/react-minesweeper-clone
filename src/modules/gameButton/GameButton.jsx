import { useState } from 'react'
import './gameButton.css'



function StateButton({gameState, onButtonClick}){
    return(
        <div className='button' onClick={() => {onButtonClick()}}>
            <div className='button-bg'>
            </div>
            <div className='stateIndicator'>
                <div className={`state ${gameState}`}></div>
                <div className='eyes'></div>
                <div className='mouth'></div>
            </div>
        </div>
    )

}


export default StateButton;