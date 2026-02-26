"use client"
import { useRouter } from 'next/navigation';
import {createContext, ReactNode, useContext, useState} from 'react'

type User = {
    email : string,
    password : string,
    username? : string
}

interface AuthContextType  {
 User : User
 SignUp : (data : {email : string , password : string, username? : string}) => void,
 Login : (data : {email: string, password : string}) => void,
 SignOut : () => void
}

const AuthContext = createContext<AuthContextType | null>(null);


export const useAuth = () => {
    const context = useContext(AuthContext)
    if(!context){
        throw new Error("Your app does not use useContext")
    }
    return context;
}


export const AuthContextProvider = ({children} : { children : ReactNode}) => {
    const [user , setUser] = useState<User | null> (null)

    const router = useRouter()


    const signUp = ({email , password, username}: {email : string, password : string, username? : string}) => {
         setUser({
            email,
            password,
            username
          })
    }

    const logIn = ({email , password}: {email : string, password : string}) => {
        if (email === 'test@gmail.com' && password === 'password'){
         
          router.push("/")
        }

    }

    const signOut = () => {
        setUser(null)
        router.push ("/login")
    }

    return (
          <AuthContext.Provider value = {
           {
            User : user!,
            SignUp : signUp,
            Login : logIn,
           SignOut :  signOut
           }
          }>
            {children}

        </AuthContext.Provider>
    
    )
}