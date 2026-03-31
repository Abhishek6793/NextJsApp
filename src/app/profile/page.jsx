import { cookies } from 'next/headers';
import {redirect} from 'next/navigation';
import LogoutProfile from '../LogoutProfile';

export default async function ProfilePage(){
    const cookieStore=await cookies();
    const user=cookieStore.get("user")?.value;
    console.log("User from cookie:", user);
    if(!user){
        redirect("/login");
    }

    return(
        <div>
            <h1>Welcome to your profile</h1>
            <p>You are logged in as {user}</p>
            <LogoutProfile />
        </div>
    )
}
