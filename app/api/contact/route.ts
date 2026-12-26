import { NextResponse } from "next/server";
export async function POST(request: Request) {
  const { name, email, message } = await request.json();
  if (!name || !email || !message) return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  console.log("Contact:", { name, email, message });
  return NextResponse.json({ received: true });
}
