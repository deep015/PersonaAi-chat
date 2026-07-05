import { NextRequest, NextResponse } from "next/server";
import { ai } from "@/lib/gemini";
import { personas } from "@/lib/personas";
import { buildPrompt } from "@/lib/prompt";

export async function POST(req: NextRequest) {
  try {
    const { persona, message, history } = await req.json();

    const selectedPersona =
      personas[persona as keyof typeof personas];

    const prompt = buildPrompt(
      selectedPersona,
      history,
      message
    );

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    return NextResponse.json({
      message: response.text,
    });

  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { message: "Something went wrong" },
      { status: 500 }
    );
  }
}