import React, { useState } from 'react'
import "./App.css";

const App = () => {

  const names=['vaishnavi','Sarojana','Puppy','Shiva','Uday','Hanvika']


  const[name,setName]=useState("")

  const getNames=()=>{

    const randomIndex = Math.floor(Math.random() * names.length);
    setName(names[randomIndex]);

  }

  return (
    <>
    <div className="card">
        <h3>Get the Random Names</h3>
        <h1>{name}</h1>
        <button onClick={getNames}>Change Name</button>
    </div>
    </>
  )
}

export default App

