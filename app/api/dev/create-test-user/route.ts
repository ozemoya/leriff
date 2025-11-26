import { NextResponse } from "next/server";
import bcrypt from "bcrypt";
import clientPromise from "../../../../lib/mongodb";

// Dev-only helper: create a test user in MongoDB so you can sign in with credentials.
// Protect by NODE_ENV !== 'production' to avoid accidental use in production.
export async function POST(req: Request) {
  if (process.env.NODE_ENV === "production") {
    return NextResponse.json({ error: "Not allowed in production" }, { status: 403 });
  }

  const body = await req.json().catch(() => ({}));
  const email = body.email || process.env.TEST_USER_EMAIL || "test@example.com";
  const password = body.password || process.env.TEST_USER_PASSWORD || "password123";

  const hashedPassword = await bcrypt.hash(password, 10);
  const client = await clientPromise;
  const db = client.db();
  const users = db.collection("users");

  // upsert by email
  const result = await users.updateOne(
    { email },
    { $set: { email, name: "Test User", hashedPassword } },
    { upsert: true }
  );

  return NextResponse.json({ ok: true, email, upsertedId: result.upsertedId ?? null });
}

export async function GET() {
  return NextResponse.json({ message: "Send a POST to create a test user (dev only)." });
}
