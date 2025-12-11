import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const { query, num_results = 5 } = await request.json();

  // TODO: Implement actual search API (Tavily, Serper, etc.)
  // This is a placeholder response
  return NextResponse.json({
    results: [
      {
        title: "Example Result 1",
        snippet: "This is a placeholder search result for: " + query,
        url: "https://example.com/1",
      },
      {
        title: "Example Result 2",
        snippet: "Another placeholder result about " + query,
        url: "https://example.com/2",
      },
    ],
    answer: `Here's what I found about ${query}...`,
  });
}
