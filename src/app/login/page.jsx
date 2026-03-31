"use client"

import { signIn } from "next-auth/react";


export default function LoginPage(){
    return(
        <div >
           <h2>Login with Google</h2>
           <button onClick={()=>signIn("google")}>Sign in with Google</button>
        </div>
    )
}
