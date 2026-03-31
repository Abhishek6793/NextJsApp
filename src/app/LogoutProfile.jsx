"use client";


import  { useRouter } from "next/navigation";

export default function LogoutProfile() {
    const router=useRouter();

    async function handleLogout(){
        await fetch("/api/logout",{
            method:"POST"
        });
        router.push("/");
    }
    return (
        <div className="min-h-screen flex items-center justify-center">
            <h2>Logout from Profile</h2>
            <button onClick={handleLogout} className="px-4 py-2 bg-red-500 text-white rounded">Logout</button>  
        </div>
    )
}