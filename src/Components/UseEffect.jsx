import React, { useEffect, useState } from 'react'

function UseEffect() {
    const [a, setA] = useState(0)
    const [b, setB] = useState(100)

    function increment() {

        setA(a + 1)
    }
    function decrement() {

        setB(b - 1)
    }


    // har baar UI change hone pr side by side chalega
    // useEffect(() => {
    //     console.log("useeffect is running")
    // })

    // sirf 1 baar chalega
    // useEffect(() => {
    //     console.log("useeffect is running")
    // }, [])


    //sirf jb a change hoga tabhi chalega
    useEffect(() => {
        console.log("useeffect is running")
    }, [a])


    return (

        <div>
            <h3> value of a is {a}</h3>
            <h3>value of b is {b} </h3>
            <button onClick={() => {
                increment()

            }}>Change value of a</button>

            <button onClick={() => {

                decrement()
            }}>Change value of b</button>

        </div>
    )
}

export default UseEffect