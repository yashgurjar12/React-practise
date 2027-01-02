import React, { createContext } from 'react'

export const MyContext = createContext();
function MoneyContext(props) {
    const money = 1000;

    return (
        <>
            <MyContext.Provider value={{ money }}>
                {props.children}
            </MyContext.Provider>
        </>
    )
}

export default MoneyContext