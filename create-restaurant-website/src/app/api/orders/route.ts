import { NextResponse } from "next/server";
import { db } from "@/db";
import { orders } from "@/db/schema";
import { desc } from "drizzle-orm";

export async function GET() {
  try {
    const list = await db.select().from(orders).orderBy(desc(orders.createdAt));
    return NextResponse.json({ orders: list }, { status: 200 });
  } catch (error: any) {
    console.error("Error fetching orders:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { customerName, customerPhone, address, orderType, items, totalPriceKzt } = body;

    if (!customerName || !customerPhone || !orderType || !items || !totalPriceKzt) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const inserted = await db.insert(orders).values({
      customerName,
      customerPhone,
      address: address || "",
      orderType,
      items,
      totalPriceKzt: Number(totalPriceKzt),
      status: "Preparing",
    }).returning();

    return NextResponse.json({ order: inserted[0], message: "Order placed successfully! Preparing fresh in our kazan." }, { status: 201 });
  } catch (error: any) {
    console.error("Error creating order:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
