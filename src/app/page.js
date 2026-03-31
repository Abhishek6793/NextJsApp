// import Image from "next/image";

// import {Button} from '@/components/ui/button';
// import {Input} from '@/components/ui/input';
// import {Card,CardContent}  from '@/components/ui/card';

// export default function Home() {
//   return (
//     <Card className="w-[350px] mx-auto mt-20 p-4 shadow-lg">
//       <CardContent>
//         <Input placeholder="Email" className="mb-3"/>
//         <Input placeholder="Password" type="password" className="mb-3"/>
//         <Button className="w-full">Login</Button>
//       </CardContent>

//     </Card>
//   );
// }
"use client"
import {useState} from "react";
import {useRouter} from "next/navigation";

export default function Home() {
    const [loginEmail,setLoginEmail]=useState("");
    const [recipientEmail,setRecipientEmail]=useState("");
  
    const router=useRouter();

    async function sendEmail(){
            const res= await fetch("/api/send-email",{
                method:"POST",
                headers:{
                    "Content-Type":"application/json"
                },
                body:JSON.stringify({
                    to:recipientEmail,
                    subject:"Test Email from Next.js",
                    html:"<h1>Hello from Next.js!</h1><p>This is a test email sent using Resend API.</p>"
                })
            });

            const contentType = res.headers.get("content-type") || "";
            const body = contentType.includes("application/json") ? await res.json() : await res.text();

            if(res.ok){
                alert("Email sent successfully");
            }else{
                const message = typeof body === "string" ? body : (body?.error || JSON.stringify(body));
                alert(`Failed to send email: ${message}`);
            }
    }

    async function handleSubmit(e){
        e.preventDefault();

        const res= await fetch("/api/login",{
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify({email: loginEmail})
        })
        if(res.ok){
            router.push("/profile");
        }else{
            alert("Login failed");
        }
    }
    return (
        <div className="min-h-screen flex items-center justify-center">
           <a href="/login" >Login Page</a>
           <h2>Cookie Login Form</h2>
           <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                 <input type="email" placeholder="Enter your email" value={loginEmail} onChange={(e)=>setLoginEmail(e.target.value)} className="border p-2 rounded"/>
                 <button type="submit" className="px-4 py-2 bg-blue-500 text-white rounded">Login</button>
           </form>

           <h2>Resend Email</h2>
           <input type="email" placeholder="Enter recipient email" value={recipientEmail} onChange={(e)=>setRecipientEmail(e.target.value)} className="border p-2 rounded"/>
           <button onClick={sendEmail} className="px-4 py-2 bg-green-500 text-white rounded">Send Email</button>
        
        </div>
    )
}