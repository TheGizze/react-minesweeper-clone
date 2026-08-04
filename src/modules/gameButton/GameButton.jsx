import { useState } from 'react'
import './gameButton.css'



function StateButton(){
    return(
        <div className='button'>
            <div className='button-bg'>
            </div>
            <div className='stateIndicator'>
                <div className="state playing"></div>
            </div>
        </div>
    )

}


export default StateButton;