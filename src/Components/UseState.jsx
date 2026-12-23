import React, { useState } from 'react'

function UseState() {
    // let count = 0;
    const [count, setcount] = useState(0);
    function increment() {
        setcount(count + 1)
    }
    function decrement() {
        setcount(count - 1)
    }
    return (
        <>
            <div >
                <h2 style={{ width: "fit-content", backgroundColor: "gray", color: "white" }}>Count: {count}</h2>
                <button onClick={increment} style={{ backgroundColor: "cyan", margin: "20px", padding: "10px", color: "black", borderRadius: "10px" }}>Increase count</button>
                <button onClick={decrement} style={{ backgroundColor: "cyan", margin: "20px", padding: "10px", color: "black", borderRadius: "10px" }}>Decrease count</button>
            </div>

        </>

    )
}

export default UseState