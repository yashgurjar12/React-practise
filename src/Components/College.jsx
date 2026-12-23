import React from 'react'
/* this is prop destructuring*/
function College({ name, add }) {
    return (

        <div>College is {name} and its address is {add} </div>
    )
}

export default College