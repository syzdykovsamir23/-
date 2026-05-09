import { NextResponse } from "next/server";
import { db } from "@/db";
import { inquiries } from "@/db/schema";
import { desc } from "drizzle-orm";

export async function GET() {
  try {
    const list = await db.select().from(inquiries).orderBy(desc(inquiries.createdAt));
    return NextResponse.json({ inquiries: list }, { status: 200 });
  } catch (error: any) {
    console.error("Error fetching inquiries:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, questionType, message } = body;

    if (!name || !questionType || !message) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const inserted = await db.insert(inquiries).values({
      name,
      questionType,
      message,
    }).returning();

    return NextResponse.json({ inquiry: inserted[0], message: "Inquiry received! Our staff will reach out to guide you." }, { status: 201 });
  } catch (error: any) {
    console.error("Error creating inquiry:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
