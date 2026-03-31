import { cookies } from "next/headers";

export async function POST(req){
    const {email}=await req.json();

    if(!email){
        return new Response("Email is required", {status:400});
    }
    // Set a cookie with the email
    const cookieStore = await cookies();
    cookieStore.set("user",email,{
        httpOnly:true,
        secure:process.env.NODE_ENV==="production",
        maxAge:60*60*24*7, // 1 week    
        });

        //cookies().set is used to set a cookie in the response. The first argument is the name of the cookie, the second argument is the value, and the third argument is an options object where we can specify properties like httpOnly, secure, and maxAge.

    return new Response("Login successful", {status:200});
}