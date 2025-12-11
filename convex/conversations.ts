import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

export const saveTranscript = mutation({
  args: {
    userId: v.id("users"),
    entries: v.array(
      v.object({
        role: v.string(),
        text: v.string(),
        timestamp: v.number(),
      })
    ),
    elevenLabsConversationId: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const conversationId = await ctx.db.insert("conversationLogs", {
      userId: args.userId,
      elevenLabsConversationId: args.elevenLabsConversationId,
      entries: args.entries,
      startedAt: args.entries[0]?.timestamp || Date.now(),
      endedAt: Date.now(),
    });

    return conversationId;
  },
});

export const getUserConversations = query({
  args: { userId: v.id("users") },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("conversationLogs")
      .withIndex("by_userId", (q) => q.eq("userId", args.userId))
      .order("desc")
      .take(50);
  },
});
