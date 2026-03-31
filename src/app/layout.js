import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Provider from "./provider";
import { headers } from "next/headers";
import Script from "next/script";

//metadata at global level
export const metadata={
   title:{
      
   }
}

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});



export default async function RootLayout({ children }) {
  const nonce = (await headers()).get("x-nonce");
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >

      <body className="min-h-full flex flex-col">
        <Provider>{children}</Provider>
        <Script nonce={nonce}>console.log("CSP working")</Script>
      </body>
    </html>
  );
}
