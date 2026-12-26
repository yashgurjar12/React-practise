import React, { useEffect, useState } from 'react'

function DataFetching() {
    const [data, setData] = useState([])

    const fetch_data = async () => {
        let d = await fetch('https://jsonplaceholder.typicode.com/posts')
        let dd = await d.json()
        console.log(dd)
        setData(dd)
    }
    useEffect(() => {
        fetch_data()
    }, [])

    return (
        <div>{data.map((items, idx) => {
            return <div key={idx}> {items.title} </div>
        })}</div>
    )
}

export default DataFetching