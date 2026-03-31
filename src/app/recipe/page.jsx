"use client"

import {useState} from "react";

export default function RecipePage(){
    const [likes ,setLikes] = useState(0);
    const [crashed, setCrashed] = useState(false);

    if(crashed){
        throw new Error("Page crashed!");
    }

    async function handlelike(){
        const res = await fetch("/api/like",{
            method:"POST",
        });
        const data = await res.json();
        setLikes(data.likes);
    }

    return(
        <div>
            <h1>Delicious Recipe</h1>
            <button onClick={() => setCrashed(true)}>Crash the page</button>
            <p>This is a delicious recipe that you will love!</p>
            <button onClick={handlelike}>❤️ Like</button>
            <p>Likes: {likes}</p>
        </div>
    )
}