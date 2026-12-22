import React, { useState } from 'react'
import Navbar from './Components/Navbar'

function App() {

  const name = 'yashji';
  return (
    <>
      <Navbar />
      <div>
        <h1>Hello React {name}</h1>
      </div>
    </>



  )
}

export default App
