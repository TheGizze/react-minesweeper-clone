import { useState } from 'react'
import './segmentedDisplay.css'

const digits = {
        "none" : {"a": false, "b": false, "c": false, "d": false, "e":false, "f":false, "g":false},
        "0" : {"a": true, "b": true, "c": true, "d": true, "e":true, "f":true, "g":false},
        "1" : {"a": false, "b": true, "c": true, "d": false, "e":false, "f":false, "g":false},
        "2" : {"a": true, "b": true, "c": false, "d": true, "e":true, "f":false, "g":true},
        "3" : {"a": true, "b": true, "c": true, "d": true, "e":false, "f":false, "g":true},
        "4" : {"a": false, "b": true, "c": true, "d": false, "e":false, "f":true, "g":true},
        "5" : {"a": true, "b": false, "c": true, "d": true, "e":false, "f":true, "g":true},
        "6" : {"a": true, "b": false, "c": true, "d": true, "e":true, "f":true, "g":true},
        "7" : {"a": true, "b": true, "c": true, "d": false, "e":false, "f":false, "g":false},
        "8" : {"a": true, "b": true, "c": true, "d": true, "e":true, "f":true, "g":true},
        "9" : {"a": true, "b": true, "c": true, "d": true, "e":false, "f":true, "g":true},
    }

function Digit({displayDigit}){
    
    const digit = digits[displayDigit];
        
    return (
        <div className="digit">
            <div className="digit-edge">
                <div className="left">
                    <div className={`edge-segment f ${digit.f ? 'on':''}`}></div>
                    <div className={`edge-segment e ${digit.e ? 'on':''}`}></div>
                </div>
                <div className="right">
                    <div className={`edge-segment b ${digit.b ? 'on':''}`}></div>
                    <div className={`edge-segment c ${digit.c ? 'on':''}`}></div>
                </div>
            </div>
            <div className="digit-center">
                <div className={`center-segment a ${digit.a ? 'on':''}`}></div>
                <div className={`center-segment g ${digit.g ? 'on':''}`}></div>
                <div className={`center-segment d ${digit.d ? 'on':''}`}></div>
            </div>
        </div>
    )
}

function parseDigits(value){

    if(value < 0){ // prevent negative values
        value = 0;
    }
    let digits = value.toString().split("");

    while (digits.length < 3) {
        digits.unshift("none");
    }
    return digits;
}

function SegmentedDisplay(props){

    const digits = parseDigits(props.displayValue);

    return(
        <div className="digit-display">
            {digits.map((digit, index) => (
                <Digit key={index} displayDigit={digit}/>
            ))}
        </div>
    )
}


export default SegmentedDisplay;