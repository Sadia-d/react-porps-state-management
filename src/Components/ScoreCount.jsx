import React, { useState } from 'react';

const ScoreCount = () => {
   
    const [score,setScore]= useState(0);
    
    const handleSix =()=>{
        setScore(p => p + 6)
    }
    
    const handleFour =()=>{
        setScore(p => p + 4)
    }
    
    const handleTwo =()=>{
        setScore(p => p + 2)
    }
    const handleOne =()=>{
        setScore(p => p + 1)
    }

    
    return (
       <div>
        <h1 className='text-4xl text-center' >Score : {score}</h1>
         <div className='flex justify-center gap-7 mt-5'>
            <button onClick={handleSix} className='px-9 text-4xl py-2 bg-amber-200 rounded-xl'>6</button>
            <button onClick={handleFour} className='px-9 text-4xl py-2 bg-amber-200 rounded-xl'>4</button>
            <button onClick={handleTwo} className='px-9 text-4xl py-2 bg-amber-200 rounded-xl'>2</button>
            <button onClick={handleOne} className='px-9 text-4xl py-2 bg-amber-200 rounded-xl'>1</button>
        </div>
       </div>
    );
};

export default ScoreCount;