// import NextAuth from "next-auth";
// import GoogleProvider from "next-auth/providers/google";

// const handler = NextAuth({
//     secret: process.env.NEXTAUTH_SECRET,
//     providers: [
//         GoogleProvider({
//             clientId: process.env.GOOGLE_CLIENT_ID,
//             clientSecret: process.env.GOOGLE_CLIENT_SECRET,
//         }),
//     ],
// });

// export { handler as GET, handler as POST };



import NextAuth from "next-auth";
import GitHubProvider from "next-auth/providers/github";
import {signIn} from "next-auth/react";

const handler=NextAuth({
    providers:[
        GitHubProvider({
            clientId:process.env.GITHUB_CLIENT_ID,
            clientSecret:process.env.GITHUB_CLIENT_SECRET,
            })
    ],
    session:{
       strategy:"jwt",
       maxAge: 24 * 60 * 60, // 24 hours
    },
    pages:{
      signIn:"/signin"
    }
});

export {handler as GET, handler as POST}