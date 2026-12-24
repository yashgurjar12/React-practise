
import React, { useState } from 'react'

function FormHandlerOptimized() {

    const [FormData, setFormData] = useState({
        name: "",
        password: "",
    })

    const submitHandler = (e) => {
        e.preventDefault()
        console.log(FormData)
        setFormData({
            name: "",
            password: ""
        })
    }

    const handleChange = (e) => {
        setFormData({
            ...FormData,
            [e.target.name]: e.target.value
        })
    }

    return (
        <>
            <div>
                <form onSubmit={submitHandler}>

                    Name:
                    <input
                        name="name"
                        value={FormData.name}
                        type="text"
                        placeholder="Enter name"
                        onChange={
                            handleChange}
                    />

                    Password:
                    <input
                        name="password"
                        value={FormData.password}
                        type="password"
                        placeholder="Enter password"
                        onChange={
                            handleChange}
                    />

                    <button type="submit">Submit</button>

                </form>
            </div>
        </>
    )
}

export default FormHandlerOptimized
