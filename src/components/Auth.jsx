import {auth, googleProvider} from "../config/firebase"
import {createUserWithEmailAndPassword, signInWithPopup, signOut} from "firebase/auth"
import { useState } from "react"


function Auth() {
    
    // TESTING
    console.log(auth?.currentUser?.email)

    // HOOKS
    const [email, setEmail] = useState("")
    const [pass, setPass] = useState("")
    

    // FUNCTIONS
    const signIn = async () => {
        try{
            await createUserWithEmailAndPassword(auth, email, pass)        
        }catch(err){
            console.error(err)
        }
    }

    const signInWithGoogle = async () => {
        try{
            await signInWithPopup(auth, googleProvider)        
        }catch(err){
            console.error(err)
        }
    }

    const logOut = async () => {
        try{
            await signOut(auth)        
        }catch(err){
            console.error(err)
        }
    }

    return(
        <div>
            <input value={email} onChange={e => setEmail(e.target.value)} placeholder="email" ></input>
            <input value={pass} type="password" onChange={e => setPass(e.target.value)} placeholder="password" ></input>
            <button onClick={signIn} className="signInBtn" >Sign In</button>
            <button onClick={signInWithGoogle} >Sign In With Google</button>
            
            <button onClick={logOut} className="logOut">Log Out</button>
        </div>
    )
}

export default Auth