import { createContext,useState,useEffect } from "react"
import {
    signInWithEmailAndPassword,
    createUserWithEmailAndPassword,
    onAuthStateChanged
} from 'firebase/auth'
import {auth} from '../firebase-config'

export const Usercontext = createContext()

export default function Context(props){

    const signUp = (email,pw) => createUserWithEmailAndPassword(auth,email,pw)
    const signIn = (email,pw) => signInWithEmailAndPassword(auth,email,pw)
    

    const [currentUser, setCurrentUser] = useState(null)
    const [loadingData, setLoadingData] = useState(true)

    useEffect(()=>{
        const unsubcribe = onAuthStateChanged(auth,(currentUser)=>{
            setCurrentUser(currentUser);
            setLoadingData(false)
        })
        return ()=> unsubcribe
    },[])

    // MODAL
    const [modalState, setModalState] = useState({
        signUpModal: false,
        SignInModal : false
    })

    const toogleModals = modal =>{
        if(modal=== 'signIn'){
            setModalState({
                signUpModal: false,
                SignInModal : true
            })
        }
        if(modal === 'signUp'){
            setModalState({
                signUpModal : true,
                SignInModal: false
            })
        }
        if(modal === 'close'){
            setModalState({
                signUpModal : false,
                SignInModal: false
            })
        }
    }

    return(
        <Usercontext.Provider value={{modalState,toogleModals,signUp,currentUser,signIn}}>
            {!loadingData && props.children}
        </Usercontext.Provider>
    )
}