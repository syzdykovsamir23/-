import { NextResponse } from "next/server";
import { db } from "@/db";
import { menuItems } from "@/db/schema";
import { eq, ilike, or } from "drizzle-orm";

const initialMenuItems = [
  {
    name: "Beshbarmak (Бешбармак)",
    nativeName: "Бешбармак",
    category: "Main Dishes",
    description: "Traditional Kazakh masterpiece featuring tender boiled horse meat and beef, served over wide hand-rolled pastry noodles with rich aromatic onion broth. A true symbol of nomad hospitality.",
    priceKzt: 6500,
    isSpecialty: true,
    available: true,
    imageUrl: "https://images.unsplash.com/photo-1544025162-d76694265947?w=800&auto=format&fit=crop&q=60",
    spicy: false,
  },
  {
    name: "Hansky Plov (Ханский Плов)",
    nativeName: "Ханский Плов",
    category: "Main Dishes",
    description: "The 'Khan's Pilaf' prepared in a cast-iron kazan with premium fragrant rice, slow-cooked lamb, yellow carrots, roasted garlic, and traditional barberries.",
    priceKzt: 4800,
    isSpecialty: true,
    available: true,
    imageUrl: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=800&auto=format&fit=crop&q=60",
    spicy: false,
  },
  {
    name: "Kuyrdak (Куырдак)",
    nativeName: "Қуырдақ",
    category: "Main Dishes",
    description: "Rich, authentic Central Asian roast made from fresh beef hearts, liver, and prime meat chunks braised with golden potatoes and caramelized onions.",
    priceKzt: 5200,
    isSpecialty: true,
    available: true,
    imageUrl: "https://images.pexels.com/photos/1872892/pexels-photo-1872892.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    spicy: false,
  },
  {
    name: "Lamb Shashlik (Шашлык из Баранины)",
    nativeName: "Қозы кәуәбі",
    category: "Grill & Shashlik",
    description: "Juicy, tender spring lamb marinated in traditional mountain herbs, grilled over open saxaul wood coals. Served with pickled red onions.",
    priceKzt: 3900,
    isSpecialty: false,
    available: true,
    imageUrl: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&auto=format&fit=crop&q=60",
    spicy: false,
  },
  {
    name: "Horse Meat Dolma (Долма из конины)",
    nativeName: "Жылқы етінен долма",
    category: "Grill & Shashlik",
    description: "Minced spiced horse meat wrapped in tender vine leaves, served with rich garlicky sour cream sauce.",
    priceKzt: 4200,
    isSpecialty: false,
    available: true,
    imageUrl: "https://images.unsplash.com/photo-1529042410759-befb1204b468?w=800&auto=format&fit=crop&q=60",
    spicy: false,
  },
  {
    name: "Golden Baursaks (Баурсаки)",
    nativeName: "Бауырсақ",
    category: "Pastries & Sides",
    description: "Puffy, golden deep-fried dough pillows. Crispy on the outside, incredibly airy inside. Perfect for dipping into broths or our signature chili sauce.",
    priceKzt: 1500,
    isSpecialty: true,
    available: true,
    imageUrl: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=800&auto=format&fit=crop&q=60",
    spicy: false,
  },
  {
    name: "Mini Samsa Assortment (Ассорти Мини-Самсы)",
    nativeName: "Самса жинағы",
    category: "Pastries & Sides",
    description: "Freshly baked flaky puff pastries stuffed with savory minced meat, spiced pumpkin, and herb-infused potatoes.",
    priceKzt: 2500,
    isSpecialty: false,
    available: true,
    imageUrl: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800&auto=format&fit=crop&q=60",
    spicy: false,
  },
  {
    name: "Astana Fresh Radish & Cucumber Salad",
    nativeName: "Астана салаты",
    category: "Salads",
    description: "Crispy market radishes, garden cucumbers, and fresh dill tossed in light home-style sunflower dressing. Highly refreshing.",
    priceKzt: 2200,
    isSpecialty: false,
    available: true,
    imageUrl: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&auto=format&fit=crop&q=60",
    spicy: false,
  },
  {
    name: "Shubat Mousse Cake (Торт-мусс из Шубата)",
    nativeName: "Шұбат мусс торты",
    category: "Desserts & Drinks",
    description: "Exclusive signature dessert crafted from whipped fermented camel milk (Shubat) cream, layered with a delicate almond sponge. Tangy, unique, and memorable.",
    priceKzt: 2800,
    isSpecialty: true,
    available: true,
    imageUrl: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&auto=format&fit=crop&q=60",
    spicy: false,
  },
  {
    name: "Rosehip & Dried Apricot Kompot",
    nativeName: "Итмұрын мен өрік компоты",
    category: "Desserts & Drinks",
    description: "Traditional slow-simmered fruit infusion packed with natural vitamins, wild rosehips, and sweet sun-dried apricots.",
    priceKzt: 1800,
    isSpecialty: false,
    available: true,
    imageUrl: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=800&auto=format&fit=crop&q=60",
    spicy: false,
  },
  {
    name: "Line Astana Draft Beer (Пиво Line)",
    nativeName: "Line сырасы",
    category: "Desserts & Drinks",
    description: "Premium cold draft beer locally brewed in Astana, poured fresh from the tap. Exceptional pairing for grilled meats.",
    priceKzt: 2000,
    isSpecialty: false,
    available: true,
    imageUrl: "https://images.unsplash.com/photo-1518099074172-2e47ee6cf6b6?w=800&auto=format&fit=crop&q=60",
    spicy: false,
  }
];

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const search = searchParams.get("search");
    const category = searchParams.get("category");

    // Check if db has any menu items
    const existing = await db.select().from(menuItems);
    if (existing.length === 0) {
      console.log("Seeding initial menu items...");
      await db.insert(menuItems).values(initialMenuItems);
    }

    // Query again with filters
    let query = db.select().from(menuItems).$dynamic();
    
    const allItems = await query;
    let filtered = allItems;

    if (category && category !== "All") {
      filtered = filtered.filter(item => item.category === category);
    }

    if (search) {
      const s = search.toLowerCase();
      filtered = filtered.filter(item => 
        item.name.toLowerCase().includes(s) || 
        item.description.toLowerCase().includes(s) ||
        (item.nativeName && item.nativeName.toLowerCase().includes(s))
      );
    }

    return NextResponse.json({ items: filtered }, { status: 200 });
  } catch (error: any) {
    console.error("Error fetching menu:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, nativeName, category, description, priceKzt, isSpecialty, imageUrl, spicy } = body;

    if (!name || !category || !description || !priceKzt) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const inserted = await db.insert(menuItems).values({
      name,
      nativeName: nativeName || "",
      category,
      description,
      priceKzt: Number(priceKzt),
      isSpecialty: !!isSpecialty,
      available: true,
      imageUrl: imageUrl || "https://images.unsplash.com/photo-1544025162-d76694265947?w=800&auto=format&fit=crop&q=60",
      spicy: !!spicy,
    }).returning();

    return NextResponse.json({ item: inserted[0] }, { status: 201 });
  } catch (error: any) {
    console.error("Error inserting menu item:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
