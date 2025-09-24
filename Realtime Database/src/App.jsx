import { getDatabase, ref, set } from "firebase/database";
import { app } from "./firebase"
import { useState } from 'react';
import './App.css'

  const db = getDatabase(app);


function App() {

  const putData = () => {
    set(ref(db, "users/saad"),{
      id : 1,
      name : "Saad",
      age : 20,
    });
  };

  return (
    <>
      <div className="app">
        <h1>Firebase React App</h1>
        <button onClick={putData}>Put Data</button>
      </div>
    </>
  )
}

export default App
