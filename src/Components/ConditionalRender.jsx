import React from 'react'

function ConditionalRender(props) {
    return (
        <>
            {/* using ternary operator */}
            {props.age >= 18
                ? <div>He can drive as he is mature</div>
                : <div>He cannot drive as he is not mature</div>
            }


            {/* If you want to render something only when the condition is true: */}
            {props.license && <div>he has license too</div>}
        </>

    )
}

export default ConditionalRender