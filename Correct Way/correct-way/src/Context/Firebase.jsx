import { createContext, useContext } from "react";
import { initializeApp } from "firebase/app";
import { createUserWithEmailAndPassword, getAuth } from "firebase/auth";
import { getDatabase, set, ref } from "firebase/database"

const firebaseConfig = {
  apiKey: "AIzaSyCImEKT1PUnBSmiA_91hH5BKyNS9nTpdtk",
  authDomain: "app-964f0.firebaseapp.com",
  projectId: "app-964f0",
  storageBucket: "app-964f0.firebasestorage.app",
  messagingSenderId: "588767812413",
  appId: "1:588767812413:web:91977cf5c92965f7944354",
  databaseURL : "https://app-964f0-default-rtdb.firebaseio.com",
};

const firebaseApp = initializeApp(firebaseConfig);
const firebaseAuth = getAuth(firebaseApp);
const database = getDatabase(firebaseApp);

const FirebaseContext =  createContext(null);

export const useFirebase = () => useContext(FirebaseContext);

export const FirebaseProvider = (props) => {
      
       const signupUserWithEmailAndPassword = (email, password) => {
         return  createUserWithEmailAndPassword(firebaseAuth, email, password)
       };

       const putData = (key, data) => set(ref(database, key), data);
       
    return(
        <FirebaseContext.Provider value={{signupUserWithEmailAndPassword, putData}}>
            {props.children}
        </FirebaseContext.Provider>
    )
}