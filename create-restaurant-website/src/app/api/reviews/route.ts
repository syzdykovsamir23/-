import { NextResponse } from "next/server";
import { db } from "@/db";
import { reviews } from "@/db/schema";
import { desc } from "drizzle-orm";

const initialReviews = [
  {
    authorName: "Nhi B",
    rating: 5,
    text: "Saksaul is a lovely traditional Kazakh restaurant. It’s spacious, well-decorated, and has comfortable seating. The staff guided us on how to eat certain dishes properly. We ordered Beshbarmak and Baursaks with chili sauce. Portions are generous. Highly recommended!",
    recommendedDish: "Beshbarmak & Golden Baursaks",
    visitType: "Tourist Visit",
  },
  {
    authorName: "Oliver H",
    rating: 5,
    text: "After trying some other high-end Kazakh restaurants, I decided to go with Saksaul today—and I don’t regret it. The Hansky Plov was excellent, and I recommend trying the local Astana beer Line, fresh from the tap. Really enjoyed my dinner on the terrace with views towards the Bayterek tower.",
    recommendedDish: "Hansky Plov & Line Draft Beer",
    visitType: "Local Expat",
  },
  {
    authorName: "Darina F",
    rating: 5,
    text: "Amazing restaurant! All the staff are really attentive and kind. Food was delicious! The place itself is really aesthetic with rich national elements. You can even try on a Kazakh national chapan robe and hat for memorable photos.",
    recommendedDish: "Kuyrdak",
    visitType: "Family Dinner",
  },
  {
    authorName: "Fiona A",
    rating: 4,
    text: "Soup and salad delicious, very authentic flavors. The atmosphere is excellent, especially the authentic central Asian tea service. Make sure to book ahead as it gets very popular in the evenings!",
    recommendedDish: "Radish & Cucumber Salad",
    visitType: "Business Dinner",
  }
];

export async function GET() {
  try {
    const existing = await db.select().from(reviews);
    if (existing.length === 0) {
      console.log("Seeding initial reviews...");
      await db.insert(reviews).values(initialReviews);
    }

    const allReviews = await db.select().from(reviews).orderBy(desc(reviews.createdAt));
    return NextResponse.json({ reviews: allReviews }, { status: 200 });
  } catch (error: any) {
    console.error("Error fetching reviews:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { authorName, rating, text, recommendedDish, visitType } = body;

    if (!authorName || !rating || !text) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const inserted = await db.insert(reviews).values({
      authorName,
      rating: Number(rating),
      text,
      recommendedDish: recommendedDish || "",
      visitType: visitType || "Casual",
    }).returning();

    return NextResponse.json({ review: inserted[0] }, { status: 201 });
  } catch (error: any) {
    console.error("Error submitting review:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
