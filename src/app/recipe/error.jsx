"use client"

export default function RecipeError({ error, reset }) {
    //{} bracket is used to destructure the props passed to the component, in this case we are destructuring the error and reset props. The error prop contains the error that was thrown in the page component, and the reset prop is a function that can be called to reset the error state and attempt to re-render the page.
    return(
        <div>
            <h1>Something went wrong!</h1>
            {error.message && <p>{error.message}</p>}
            <p>We couldn't load the recipe. Please try again later.</p>
            <button onClick={() => reset()}>Try Again</button>
            {/* //reset function will reset the error state and attempt to re-render the page
            //error state means the error that was thrown in the page component, in this case when the "Crash the page" button is clicked, it will throw an error and this error will be caught by this error component and displayed to the user. The user can then click the "Try Again" button to reset the error state and attempt to re-render the page. */}
        </div>
    )
}