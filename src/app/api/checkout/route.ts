import { NextResponse } from "next/server";
import Stripe from "stripe";

// Initialize Stripe with the provided secret key
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY as string, {
  apiVersion: "2026-03-25.dahlia", // use standard API version
});

export async function POST(req: Request) {
  try {
    const { origin } = new URL(req.url);
    const { walletAddress } = await req.json();

    // Create Checkout Sessions from body params.
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: {
              name: "MintyGen Premium Tier",
              description: "Unlock faster AI generations, exclusive traits, and 4K resolution.",
              images: ["https://i.imgur.com/3q15zF5.png"], // Placeholder image
            },
            unit_amount: 1999, // $19.99
          },
          quantity: 1,
        },
      ],
      metadata: {
        walletAddress: walletAddress || "guest",
      },
      mode: "payment",
      success_url: `${origin}/premium?success=true`,
      cancel_url: `${origin}/premium?canceled=true`,
    });

    return NextResponse.json({ url: session.url });
  } catch (error: any) {
    console.error("Stripe Error:", error);
    return NextResponse.json(
      { error: error.message || "Internal Server Error" },
      { status: 500 }
    );
  }
}
