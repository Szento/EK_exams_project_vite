import { useState, useEffect } from "react";
function Items() {
    
    const DURATION = 5;

    const [count, setCount] = useState(0);
    const [timeLeft, setTimeLeft] = useState(DURATION);
    const [hasStarted, setHasStarted] = useState(false);
    const increment = () => setCount(prevCount => prevCount + 1);
    
    const isRunning = hasStarted && timeLeft;
    const finished = timeLeft === 0;
    
    useEffect(() => {

        if(!isRunning) return;
        
        const intervalId = setInterval(() => {
            setTimeLeft(t => t -1)
        }, 1000);

        return () => clearInterval(intervalId);

    }, [isRunning]);

    const handleClick = () =>{
        if(timeLeft === 0) return;
        setHasStarted(true);
        increment();
    }

    const reset =()=>{
        setCount(0);
        setHasStarted(false);
        setTimeLeft(DURATION);
    }

    return (
        <div>
            <button onClick={increment}>touch me</button>
            
            <p>Time left: {timeLeft}s</p>
            <p>Clicks: {count}</p>
            <button onClick={handleClick} disabled={finished}>
                {isRunning ? "Click!" : finished ? "done" : "Click to start"}
            </button>
            {finished && <p>Your speed: {(count / DURATION).toFixed(2)} clicks/sec</p>}
            <button onClick={reset}>Reset</button>
        </div>
    )
}

export default Items;