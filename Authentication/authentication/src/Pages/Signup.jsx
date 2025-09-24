import React, { useState } from "react";
import { getAuth, createUserWithEmailAndPassword, GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { app } from "../firebase";

const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();
function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const createUser = () => {
    createUserWithEmailAndPassword(auth, email, password).then((val)=> alert("Success", val))
  };

  const signupWithGoogle = () => {
    signInWithPopup(auth, googleProvider);
  }

  return (
    <>
      <div className="signup-page">
        <h1>Signup</h1>
        <label htmlFor="">Email</label>
        <input
          type="email"
          placeholder="required email"
          onChange={(e) => setEmail(e.target.value)}
          value={email}
        />
        <label htmlFor="">Password</label>
        <input
          type="password"
          required
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
          value={password}
        />
        <button onClick={createUser}>Signup</button>
        <br />
        <button onClick={signupWithGoogle}>Signin with Google</button>
      </div>
    </>
  );
}

export default Signup;
