import React from 'react'

function Student(props) {
    return (
        <>
            <div>
                <p> the name of student is <b>{props.name} and rollNo is {props.rollNo}   </b> </p>
            </div>
        </>
    )
}

export default Student