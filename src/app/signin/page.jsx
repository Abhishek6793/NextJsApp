"use client"

import {signIn} from "next-auth/react";

export default function SignIn() {
    return(
        <div className="min-h-screen flex items-center justify-center">
            <button onClick={()=>signIn("github",{callbackUrl:"/dashboard"})} className="px-4 py-2 bg-blue-500 text-white rounded">Sign in with GitHub</button>
        </div>
    )
}