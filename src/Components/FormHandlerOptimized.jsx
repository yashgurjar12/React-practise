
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
            <div className='container'>
                <h2>Login</h2>
                <form onSubmit={submitHandler}>

                    <label >Name</label>
                    <input
                        name="name"
                        value={FormData.name}
                        type="text"
                        placeholder="Enter name"
                        onChange={
                            handleChange}
                    />

                    <label >Password</label>
                    <input
                        name="password"
                        value={FormData.password}
                        type="password"
                        placeholder="Enter password"
                        onChange={
                            handleChange}
                    />

                    <button type="submit" id='Login button'>Login</button>

                </form>
            </div>
        </>
    )
}

export default FormHandlerOptimized
