import { NextResponse } from 'next/server';


//simple edge safe nonce 

function generateNonce(){
    //create a random array of 16 bytes
    const array=new Uint32Array(16);
    //generate random values and fill the array
    crypto.getRandomValues(array);
    //convert the array to a base64 string
    return btoa(String.fromCharCode(...array));
    //btoa is a built in function that converts a string to base64
}
//nonce is a random string that is used to prevent cross site scripting attacks. 
// It is generated on the server and sent to the client, and then the client includes it in the request headers when making requests to the server.
//  The server can then verify that the nonce is valid before processing the request.

//cross site scripting attacks are a type of attack where an attacker injects malicious code into a website, and then the victim's browser executes the code.

export function middleware(request){
    
    const nonce = generateNonce();

    //set the Content-Security-Policy header to allow only scripts and styles with the correct nonce, and to block all other sources of content.
    const response=NextResponse.next();


    //the Content-Security-Policy header is a security feature that helps to prevent cross site scripting attacks by specifying which sources of content are allowed to be loaded by the browser.
    // In this example, we are allowing only scripts and styles that have the correct nonce, and blocking all other sources of content.
    // The 'self' keyword allows content to be loaded from the same origin as the page, while the 'nonce-{nonce}' syntax allows content to be loaded only if it has the correct nonce value.
    // The 'img-src' directive allows images to be loaded from the same origin and from data URLs, while the 'font-src' directive allows fonts to be loaded only from the same origin.
    //same origin means the same domain, protocol, and port. For example, if the page is loaded from https://example.com, then content can only be loaded from https://example.com and not from any other domain or protocol.
    // The 'connect-src' directive allows connections to be made only to the same origin, while the 'frame-ancestors' directive prevents the page from being embedded in a frame or iframe. The 'base-uri' and 'form-action' directives restrict the base URL and form submission URLs to the same origin, respectively.
    // The .replace(/\s{2,}/g, " ").trim() part is used to remove extra whitespace from the header value, which can help to reduce the size of the header and improve performance.
    //headers are key-value pairs that are sent by the server to the client in the response, and they provide information about the response and how it should be handled by the client. The Content-Security-Policy header is one of many headers that can be set by the server to control how the client handles the response.
    response.headers.set(
        "Content-Security-Policy",
        `default-src 'self'; 
        script-src 'self' 'nonce-${nonce}';
        style-src 'self' 'nonce-${nonce}';
        img-src 'self' data:;
        font-src 'self';
        connect-src 'self';
        frame-ancestors 'none';
        base-uri 'self';
        form-action 'self';`
        .replace(/\s{2,}/g, " ").trim()
        
    )

    //set the nonce in a custom header so that it can be accessed by the client, and then the client can include it in the request headers when making requests to the server. 
    // The server can then verify that the nonce is valid before processing the request.
    response.headers.set("x-nonce", nonce);




    const user=request.cookies.get("user")?.value;
    
   

    //protect profile routes
    if(!user && request.nextUrl.pathname.startsWith("/profile")){
        return NextResponse.redirect(new URL("/",request.url));
    }

    return NextResponse.next();
}

//apply middleware only to these routes

export const config={
    matcher:["/profile/:path*"]

}
