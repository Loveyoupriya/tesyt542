import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { Article } from "@/models/Article";

export async function POST(
  req: NextRequest,
  { params }: { params: { slug: string } }
) {
  try {
    await connectDB();
    const { slug } = params;
    const article = await Article.findOneAndUpdate(
      { slug },
      { $inc: { likes: 1 } },
      { new: true }
    );
    if (!article) {
      return NextResponse.json({ error: "Article not found" }, { status: 404 });
    }
    return NextResponse.json({ likes: article.likes });
  } catch (error) {
    return NextResponse.json({ error: "Failed to like article" }, { status: 500 });
  }
}
