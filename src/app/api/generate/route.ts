import { NextResponse } from "next/server";
import Replicate from "replicate";

// Initialize Replicate client
const replicate = new Replicate({
  auth: process.env.REPLICATE_API_TOKEN,
});

export async function POST(req: Request) {
  try {
    const { prompt, isPremium, style } = await req.json();

    if (!prompt) {
      return NextResponse.json(
        { error: "Prompt is required" },
        { status: 400 }
      );
    }

    // Using stability-ai/sdxl as the preferred PFP generation model
    const model = "stability-ai/sdxl:39ed52f2a78e934b3ba6e2a89f5b1c712de7dfea535525255b1aa35c5565e08b";
    
    // Customize prompt to ensure PFP style based on premium selection
    let styleModifier = "";
    if (isPremium && style && style !== "none") {
      if (style === "cyberpunk") styleModifier = "cyberpunk aesthetic, neon lighting, futuristic, dark background, ";
      else if (style === "anime") styleModifier = "anime style, studio ghibli, cel shaded, vibrant colors, ";
      else if (style === "3d") styleModifier = "3d render, octane render, unreal engine 5, ray tracing, ";
    }
    
    const optimizedPrompt = `A high quality, highly detailed profile picture (PFP) style portrait of ${styleModifier}${prompt}. Centered, symmetrical, perfect lighting, masterpiece, 8k resolution, stylized.`;

    console.log("Calling Replicate with prompt:", optimizedPrompt);

    const output = await replicate.run(model, {
      input: {
        prompt: optimizedPrompt,
        negative_prompt: "ugly, blurry, low resolution, deformed, bad anatomy, text, watermark",
        width: 1024,
        height: 1024,
        refine: "expert_ensemble_refiner",
        apply_watermark: false,
        // Premium feature 1: Higher quality generation
        num_inference_steps: isPremium ? 50 : 25,
        // Premium feature 2: 2 variations instead of 1
        num_outputs: isPremium ? 2 : 1,
      },
    });

    // Output is an array of strings (URLs)
    const imageUrls = Array.isArray(output) ? output : [output];

    if (!imageUrls || imageUrls.length === 0) {
      throw new Error("No image generated");
    }

    return NextResponse.json({ imageUrls });
  } catch (error: any) {
    console.error("Generation error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to generate image" },
      { status: 500 }
    );
  }
}
