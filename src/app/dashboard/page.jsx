import {getServerSession} from 'next-auth';
import {redirect} from 'next/navigation';
import LogoutButton from '../LogoutButton.jsx';

export default async function DashboardPage(){
    const session=await getServerSession();

    if(!session){
        redirect("/signin");
    }
    return(
        <div>
            <h1>Welcome to the Dashboard</h1>
            <p>`You are logged in as ${session.user.email}`</p>
            <img src={session.user.image} alt="Profile Picture" className="w-16 h-16 rounded-full mt-4" />
            <LogoutButton />
        </div>
    )
}