import React from 'react'
import People from './People'

function StateGov(props) {
    return (
        <>

            <div>State Government</div>
            <People money={props.money} />
        </>
    )
}

export default StateGov