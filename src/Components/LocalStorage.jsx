import React, { useState } from 'react'

function LocalStorage() {

    const [theme, settheme] = useState(
        localStorage.getItem("theme") || "Light"
    )
    function changeTheme() {
        let newTheme = theme === "Light" ? "Dark" : "Light"
        settheme(newTheme);

        localStorage.setItem("theme", newTheme)
    }

    return (
        <div style={{
            backgroundColor: theme === "Light" ? "white" : "black",
            color: theme === "Light" ? "black" : "white",
            height: "150px",
            width: "250px",
            textAlign: "center",
            border: "2px solid black",
            borderRadius: "5px",
            padding: "30px"
        }}>
            <h2>{theme} Theme </h2>
            <button onClick={changeTheme} >Change Theme</button>


        </div>
    )
}

export default LocalStorage