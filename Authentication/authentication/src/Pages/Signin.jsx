import React, { useState } from "react";
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";
import { app } from "../firebase";

const auth = getAuth(app);
function Signin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const signinUser = () => {
    signInWithEmailAndPassword(auth, email, password)
      .then((val) => console.log(val, "login"))
      .catch((err) => console.log(err, "error ha"));
  };
  return (
    <>
      <div className="signin">
        <h1>Signin</h1>
        <label htmlFor="">Enter your Email</label>
        <input
          type="email"
          placeholder="Enter your email"
          required
          onChange={(e) => setEmail(e.target.value)}
          value={email}
        />
        <label htmlFor="">Enter your Passowrd</label>
        <input
          type="password"
          placeholder="Enter your Password"
          required
          onChange={(e) => setPassword(e.target.value)}
          value={password}
        />
        <button onClick={signinUser}>Signin</button>
      </div>
    </>
  );
}

export default Signin;
