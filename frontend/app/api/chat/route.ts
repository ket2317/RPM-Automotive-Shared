import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const chatApiUrl =
      process.env.CHAT_API_URL ||
      (process.env.CHAT_API_HOST
        ? `https://${process.env.CHAT_API_HOST}/chat`
        : "http://127.0.0.1:5050/chat");

    const response = await fetch(chatApiUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      return NextResponse.json(
        { error: "Chat backend unavailable" },
        { status: response.status },
      );
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch {
    return NextResponse.json(
      { error: "Chat backend unavailable" },
      { status: 503 },
    );
  }
}
