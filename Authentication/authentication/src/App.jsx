import { createUserWithEmailAndPassword, getAuth, onAuthStateChanged, signOut } from "firebase/auth";
import { useEffect, useState } from "react";
import { app } from "./firebase";
import "./App.css";
import Signup from "./Pages/Signup";
import Signin from "./Pages/Signin";


const auth = getAuth(app);


function App() {

  const [user, setUser] = useState(null);
  
   useEffect(()=>{
      onAuthStateChanged(auth, user => {
        if(user){
          // yes you are logged in
           setUser(user)
        }else{
          // user is logged out
            setUser(null);
        }
      })
   },[]);

   if(user === null){
      return(
        <div className="app">
        <Signup/>
        <Signin/>
      </div>
      )
   }

  return (
    <>
      <div className="App">
        <p>Hello {user.email}</p>
        <button onClick={()=> signOut(auth)}>Logout</button>
      </div>
    </>
  );
}

export default App;
