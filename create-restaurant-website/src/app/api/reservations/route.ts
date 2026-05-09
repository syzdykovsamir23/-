import { NextResponse } from "next/server";
import { db } from "@/db";
import { reservations } from "@/db/schema";
import { desc } from "drizzle-orm";

export async function GET() {
  try {
    const list = await db.select().from(reservations).orderBy(desc(reservations.createdAt));
    return NextResponse.json({ reservations: list }, { status: 200 });
  } catch (error: any) {
    console.error("Error fetching reservations:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { customerName, customerPhone, date, time, guestsCount, seatingPreference, notes } = body;

    if (!customerName || !customerPhone || !date || !time || !guestsCount || !seatingPreference) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const inserted = await db.insert(reservations).values({
      customerName,
      customerPhone,
      date,
      time,
      guestsCount: Number(guestsCount),
      seatingPreference,
      notes: notes || "",
      status: "Confirmed",
    }).returning();

    return NextResponse.json({ reservation: inserted[0], message: "Reservation confirmed successfully! We look forward to welcoming you." }, { status: 201 });
  } catch (error: any) {
    console.error("Error creating reservation:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
