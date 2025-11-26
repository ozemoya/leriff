import { NextRequest, NextResponse } from "next/server";
import clientPromise from "../../../../lib/mongodb";
import bcrypt from "bcrypt";
import { randomBytes } from "crypto";
import { rateLimit } from "../../../../lib/rate-limit";

// POST /api/auth/register
export async function POST(req: NextRequest) {
  const { limited, response } = rateLimit(req, 3, 3600000); // 3 per hour
  if (limited) return response;

  try {
    const body = await req.json();
    const email = String(body?.email || "").trim().toLowerCase();
    const password = String(body?.password || "").trim();
    const name = body?.name ? String(body.name).trim() : undefined;

    if (!email || !password) {
      return NextResponse.json({ error: "MissingFields" }, { status: 400 });
    }
    if (password.length < 6) {
      return NextResponse.json({ error: "PasswordTooShort" }, { status: 400 });
    }
    if (!email.includes("@")) {
      return NextResponse.json({ error: "InvalidEmail" }, { status: 400 });
    }

    const client = await clientPromise;
    const db = client.db();
    const users = db.collection("users");

    const existing = await users.findOne({ email });
    if (existing) {
      return NextResponse.json({ error: "UserExists" }, { status: 409 });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const verificationToken = randomBytes(32).toString("hex");
    const verificationTokenExpiry = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 hours

    const res = await users.insertOne({
      email,
      name: name || null,
      hashedPassword,
      emailVerified: false,
      verificationToken,
      verificationTokenExpiry,
      createdAt: new Date(),
    });

    // In a real app, send verification email here
    console.log(`Verification token for ${email}: ${verificationToken}`);

    return NextResponse.json(
      {
        id: res.insertedId.toString(),
        email,
        name: name || null,
        message: "Registration successful. Please check your email to verify your account.",
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("/api/auth/register error:", err);
    return NextResponse.json({ error: "ServerError" }, { status: 500 });
  }
}
