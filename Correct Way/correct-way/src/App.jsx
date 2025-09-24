import { useState } from "react";
import "./App.css";
import { useFirebase } from "./Context/Firebase";

function App() {
  const [email, setEmail] = useState("");
  const [password, setPassowrd] = useState("");

  const firebase = useFirebase();
  console.log(firebase, "firebase");

  return (
    <>
      <div className="App">
        <h1>Firebase</h1>
        <input
          type="email"
          placeholder="Enter Email"
          onChange={(e) => setEmail(e.target.value)}
          value={email}
          required
        />
        <input
          type="password"
          placeholder="Enter Password"
          onChange={(e) => setPassowrd(e.target.value)}
          value={password}
          required
        />
        <button
          onClick={() => {
              firebase.signupUserWithEmailAndPassword(email, password)
              firebase.putData("users/" + "saadBukhari", { email, password });
          }}
        >
          Signup
        </button>
      </div>
    </>
  );
}

export default App;
