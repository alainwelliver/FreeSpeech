import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const { cuisine, location, price_range } = await request.json();

  // TODO: Implement actual restaurant search (Google Places, Yelp, etc.)
  // This is a placeholder response
  const restaurants = [
    {
      name: `Sample ${cuisine || ""} Restaurant`,
      address: `123 Main St, ${location}`,
      rating: 4.5,
      price_level: price_range || "$$",
      open_now: true,
    },
  ];

  return NextResponse.json({
    restaurants,
    summary: `Found ${restaurants.length} restaurants: ${restaurants
      .map((r) => `${r.name} (${r.rating}★)`)
      .join(", ")}`,
  });
}
