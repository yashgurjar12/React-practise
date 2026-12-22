// import React from 'react'

function Card(props) {
    return (
        <>
            <div className="card">
                <img src={props.image} alt="Card Image" />

                <div className="card-content">
                    <h2>{props.title}</h2>
                    <p>{props.description}</p>
                    <button>{props.buttonText}</button>
                </div>
            </div>
        </>
    )
}

export default Card