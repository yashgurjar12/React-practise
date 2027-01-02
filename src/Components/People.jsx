import React from 'react'
import { useContext } from 'react'
import { MyContext } from './MoneyContext'

function People() {
    // console.log("context ", useContext(MyContext))
    const { money } = useContext(MyContext)
    return (
        <>
            <div>People recieve money = {money}</div>

        </>
    )
}

export default People