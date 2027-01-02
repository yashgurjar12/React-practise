import React from 'react'
import StateGov from './StateGov';

function CentralGov() {
    const money = 1000;
    return (
        <>
            <div>Central Government</div>
            <StateGov money={money} />
        </>
    )
}

export default CentralGov