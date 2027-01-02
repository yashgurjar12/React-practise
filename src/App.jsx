import React, { useState } from 'react'
import Navbar from './Components/Navbar'
import Student from './Components/Student';
import College from './Components/College';
import Card from './Components/Card';
import ConditionalRender from './Components/ConditionalRender';
import UseState from './Components/UseState';
import FormHandling from './Components/FormHandling';
import FormHandlerOptimized from './Components/FormHandlerOptimized';
import LocalStorage from './Components/LocalStorage';
import DataFetching from './Components/DataFetching';
import Axioss from './Components/Axioss';
import UseEffect from './Components/UseEffect';
import CentralGov from './Components/CentralGov';

function App() {
  const cards = [
    {
      id: 1,
      image: "https://picsum.photos/300/180",
      title: "HTML & CSS",
      description: "Learn HTML and CSS to create beautiful and responsive websites.",
      buttonText: "Read More"
    },
    {
      id: 2,
      image: "https://picsum.photos/300/181",
      title: "React JS",
      description: "Learn React JS to build fast and interactive user interfaces.",
      buttonText: "Read More"
    }
  ];
  const namee = 'yashji';
  return (
    <>
      <Navbar />
      <div>
        <h1>Hello React {namee}</h1>
      </div>
      <Student name="yash" rollNo={12} />  {/* passing props to child components */}
      <Student name={namee} />
      <College name="IPS" add="indore" />


      <div style={{ backgroundColor: "red", display: "flex", gap: "20px" }}>
        {/* passing array of objects to child components */}
        {cards.map(function (elem) {
          return <Card image={elem.image} title={elem.title} description={elem.description} buttonText={elem.buttonText} />
        })}
        {/* <Card /> */}
      </div>


      {/* conditional rendering */}
      <ConditionalRender age={18} license={false} />

      {/* useState */}
      <UseState />

      {/* <FormHandling /> */}
      <FormHandlerOptimized />


      {/* Local Storage and useState : Ex: theme toggle */}
      <LocalStorage />


      {/* useEffect example with data fetching */}
      {/* <DataFetching /> */}


      {/* Axios example with data fetching */}
      {/* <Axioss /> */}


      {/* useEffect hook example */}
      <UseEffect />


      {/* React Router dom:- react-02 folder me  */}

      {/* Prop Drilling: means passing data unnecessarily between components , it's solution is Context API*/}
      {/* ex of prop drilling: suppose central gov want to send money to people , but the system follows heirarchy means central->state->people, passing money unnecessarily to state here , is ex of prop drilling */}
      <CentralGov />

      {/*UseContext and toolkit like redux helps to solve this problem*/}
    </>



  )
}

export default App
