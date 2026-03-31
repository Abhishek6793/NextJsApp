import { Resend } from "resend";

const resendApiKey = process.env.RESEND_API_KEY;
const resend = resendApiKey ? new Resend(resendApiKey) : null;

const fromAddress =
    process.env.RESEND_FROM ||
    process.env.RESEND_FROM_EMAIL ||
    "My NextJs Application <onboarding@resend.dev>";

export async function POST(req){
    try {
        if (!resend) {
            return Response.json(
                {
                    success: false,
                    error: "Missing RESEND_API_KEY. Add it to .env.local and restart `npm run dev`."
                },
                { status: 500 }
            );
        }
        
        const {to,subject,html} = await req.json();
        if(!to || !subject || !html){
            return Response.json(
                { success: false, error: "Missing required fields: to, subject, html" },
                { status: 400 }
            );
        }
        const result = await resend.emails.send({
            from: fromAddress,
            to,
            subject,
            html
        });

        if (result?.error) {
            console.error("Resend rejected email:", result.error);
            return Response.json(
                {
                    success: false,
                    error: result.error.message || "Resend validation error",
                    details: result.error,
                },
                { status: result.error.statusCode || 400 }
            );
        }

        console.log("Email sent successfully:", result);
        return Response.json({success:true, data: result.data}, {status:200});
    } catch (error) {
        console.error("Error sending email:", error);
        return Response.json(
            {
                success: false,
                error: error?.message || "Failed to send email",
            },
            { status: 500 }
        );
    }
}
    