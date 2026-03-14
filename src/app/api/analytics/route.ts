import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { Article } from "@/models/Article";
import { AITool } from "@/models/AITool";
import { User } from "@/models/User";

export async function GET() {
  try {
    await connectDB();

    const [totalArticles, publishedArticles, totalViews, totalLikes, totalTools, totalUsers] =
      await Promise.all([
        Article.countDocuments(),
        Article.countDocuments({ published: true }),
        Article.aggregate([{ $group: { _id: null, total: { $sum: "$views" } } }]),
        Article.aggregate([{ $group: { _id: null, total: { $sum: "$likes" } } }]),
        AITool.countDocuments(),
        User.countDocuments(),
      ]);

    return NextResponse.json({
      totalArticles,
      publishedArticles,
      draftArticles: totalArticles - publishedArticles,
      totalViews: totalViews[0]?.total || 0,
      totalLikes: totalLikes[0]?.total || 0,
      totalTools,
      totalUsers,
    });
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch analytics" }, { status: 500 });
  }
}
