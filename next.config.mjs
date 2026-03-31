/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  reactCompiler: true,
  
  // The headers function is used to set custom headers for all routes in the application. 
  // In this example, we are setting the X-Frame-Options header to DENY, which prevents the page from being embedded in a frame or iframe, and the X-Content-Type-Options header to nosniff, which prevents the browser from trying to guess the content type of a response. We are also setting the Reference-Policy header to strict-origin-when-cross-origin, which controls how much referrer information is sent with requests.
  // The headers function is an asynchronous function that returns an array of objects, where each object represents a set of headers to be applied to a specific set of routes. The sources property specifies the routes to which the headers should be applied, and the headers property is an array of key-value pairs representing the headers to be set.
  // async headers(){
  //   return [{
  //      source:"/(.*)",
  //      headers:[
  //       {
  //         key:"X-Frame-Options",
  //         value:"DENY"
  //       },
  //       {
  //         key:"X-Content-Type-Options",
  //         value:"nosniff"
  //       },
  //       {
  //          key:"Referrer-Policy",
  //          value:"strict-origin-when-cross-origin"
  //       }
  //      ]
  //   }]
  // }

};

export default nextConfig;
