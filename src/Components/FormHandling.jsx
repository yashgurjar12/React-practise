import React, { useState } from 'react'

function FormHandling() {
    // const [name, setname] = useState("")
    const submitHandler = (e) => {
        e.preventDefault()
        console.log(FormData)
        setFormData({
            name: "",
            password: ""
        })
    }
    const [FormData, setFormData] = useState({
        name: "",
        password: "",
    })


    return (
        <>

            <div>
                <form onSubmit={(e) => {
                    submitHandler(e)
                    // or directly yahi likh do-> e.preventDefault()
                }} >
                    Name: <input name='name' value={FormData.name} type="text" placeholder='enter name' onChange={(e) => {
                        // console.log(e.target.value)
                        setFormData({ ...FormData, name: e.target.value })
                    }} />

                    Password: <input name='password' value={FormData.password} type="password" placeholder='enter password' onChange={(e) => {
                        // console.log(e.target.value)
                        setFormData({ ...FormData, password: e.target.value })
                    }} />
                    <button>Submit</button>

                </form>
            </div>
        </>

    )
}

export default FormHandling