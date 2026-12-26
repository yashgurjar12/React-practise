import React from 'react'
import axios from 'axios'

function Axioss() {

    const fetch_data = async () => {
        // let d = await fetch('https://jsonplaceholder.typicode.com/posts')
        // let dd = await d.json()
        // console.log(dd)

        let d = await axios.get('https://jsonplaceholder.typicode.com/posts')
        console.log(d)

    }
    fetch_data()

    return (
        <div>Axioss</div>
    )
}

export default Axioss