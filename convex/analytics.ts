import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

export const recordReplySelection = mutation({
  args: {
    userId: v.id("users"),
    selectedText: v.string(),
    category: v.string(),
    allOptions: v.array(
      v.object({
        id: v.string(),
        text: v.string(),
        category: v.string(),
      })
    ),
  },
  handler: async (ctx, args) => {
    await ctx.db.insert("replySelections", {
      userId: args.userId,
      selectedText: args.selectedText,
      category: args.category,
      allOptions: args.allOptions,
      createdAt: Date.now(),
    });
  },
});

export const getReplyPatterns = query({
  args: { userId: v.id("users") },
  handler: async (ctx, args) => {
    const selections = await ctx.db
      .query("replySelections")
      .withIndex("by_userId", (q) => q.eq("userId", args.userId))
      .order("desc")
      .take(100);

    // Analyze patterns (e.g., most selected categories)
    const categoryCount: Record<string, number> = {};
    selections.forEach((selection) => {
      categoryCount[selection.category] =
        (categoryCount[selection.category] || 0) + 1;
    });

    return {
      totalSelections: selections.length,
      categoryPreferences: categoryCount,
      recentSelections: selections.slice(0, 10),
    };
  },
});
