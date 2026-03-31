let countLikes=0;

export async function POST(request){
    countLikes++;
    return Response.json({ likes: countLikes });
}