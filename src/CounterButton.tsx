import React from 'react'
import { useState } from 'react'

interface ButtonProps {
    objName: string;
    onCountChange?: (newCount: number) => void;
}

const CounterButton: React.FC<ButtonProps> = ({
    objName = "Default",
    onCountChange
}) => {
    const [count, setCount] = useState(0)
    
    const handleClick = () => {
        setCount(prev => {
            const newCount = prev + 1;
            console.log(`Changing from ${prev} to ${newCount}`);
            onCountChange?.(newCount);
            return newCount;

        })
    }
    return (
        <button className={`button`} onClick={handleClick}>
        <p> {objName} : {count}</p>
        </button>
    )
}


export default CounterButton
