import { InquiryTemplate } from "@/components/emails/inquiry-template";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

interface SelectedOption {
  name: string;
  price: number;
  suffix?: string;
}

interface InquiryRequestBody {
  email: string;
  selectedOptions: SelectedOption[];
  basePrice: number;
  totalPrice: number;
}

export async function POST(request: Request) {
  try {
    const body: InquiryRequestBody = await request.json();
    const { email, selectedOptions, basePrice, totalPrice } = body;

    if (!email) {
      return Response.json({ error: "Email is required" }, { status: 400 });
    }

    const { data, error } = await resend.emails.send({
      from: "LaunchIt <inquiry@launchit.today>",
      to: ["om@launchit.today", "shubh@launchit.today", "admin@launchit.today"],
      replyTo: email,
      subject: `New Custom Plan Inquiry - $${totalPrice.toLocaleString()} Estimate`,
      react: InquiryTemplate({
        email,
        selectedOptions: selectedOptions || [],
        basePrice: basePrice || 799,
        totalPrice: totalPrice || 799,
      }),
    });

    if (error) {
      console.error("Resend error:", error);
      return Response.json({ error }, { status: 500 });
    }

    return Response.json({ success: true, data });
  } catch (error) {
    console.error("API error:", error);
    return Response.json({ error: "Failed to send inquiry" }, { status: 500 });
  }
}
