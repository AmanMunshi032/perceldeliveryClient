import React, { useEffect, useState } from 'react';
import { Authcontext } from './Authcontext';
import { createUserWithEmailAndPassword, GoogleAuthProvider, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut, updateProfile } from 'firebase/auth';
import { auth } from '../Firebase/Firebaseinit';

const Googleprovider = new GoogleAuthProvider()

const Authprovider = ({children}) => {
  const [user, setuser]=useState(null)
  const [loadin, setloadin]=useState(true)
    const CreatUser = (email, password)=>{
        setloadin(true)
        return createUserWithEmailAndPassword(auth,email,password)
    }
    const Signin = (email ,password)=>{
          setloadin(true)
        return signInWithEmailAndPassword (auth,email,password)
    }

    const sigInwithgoogle = ()=>{
        setloadin(true)
        return signInWithPopup(auth ,Googleprovider)
    }
    const UpdateUserprofile = profileinfo =>{
         return updateProfile(auth.currentUser, profileinfo)
    }
    const Logout = ()=>{
        setloadin(true)
        return signOut(auth)
    }
    useEffect(()=>{
        const unsubscribe = onAuthStateChanged(auth,CurrentUser=>{
            setuser(CurrentUser)
            setloadin(false)
        })
        return ()=>{
        unsubscribe()
        }
    },[])
     
    const authinfo = {
        user,
        loadin,
        CreatUser ,
         Signin ,
         sigInwithgoogle,
          UpdateUserprofile,
         Logout,
        
    }
    return (
       <Authcontext value={authinfo}>
          {children}
       </Authcontext>
    );
};

export default Authprovider;