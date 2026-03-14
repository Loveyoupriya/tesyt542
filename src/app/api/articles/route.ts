import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { Article } from "@/models/Article";
import { calculateTrendingScore, estimateReadingTime, generateSlug } from "@/lib/trending";

export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const { searchParams } = new URL(req.url);
    const category = searchParams.get("category");
    const limit = parseInt(searchParams.get("limit") || "20");
    const page = parseInt(searchParams.get("page") || "1");
    const sort = searchParams.get("sort") || "createdAt";
    const featured = searchParams.get("featured");
    const trending = searchParams.get("trending");

    const query: Record<string, unknown> = { published: true };
    if (category) query.category = category;

    let sortObj: Record<string, 1 | -1> = { createdAt: -1 };
    if (sort === "trending") sortObj = { trendingScore: -1 };
    if (sort === "views") sortObj = { views: -1 };
    if (trending === "true") sortObj = { trendingScore: -1 };

    const skip = (page - 1) * limit;

    let articlesQuery = Article.find(query).sort(sortObj).skip(skip).limit(limit);

    if (featured === "true") {
      articlesQuery = Article.find(query).sort({ trendingScore: -1 }).limit(1);
    }

    const [articles, total] = await Promise.all([
      articlesQuery.lean(),
      Article.countDocuments(query),
    ]);

    return NextResponse.json({ articles, total, page, pages: Math.ceil(total / limit) });
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch articles" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const body = await req.json();

    const slug = generateSlug(body.title);
    const readingTime = estimateReadingTime(body.content || "");

    const article = await Article.create({
      ...body,
      slug,
      readingTime,
      trendingScore: 0,
    });

    return NextResponse.json(article, { status: 201 });
  } catch (error: any) {
    if (error.code === 11000) {
      return NextResponse.json({ error: "Article with this slug already exists" }, { status: 409 });
    }
    return NextResponse.json({ error: "Failed to create article" }, { status: 500 });
  }
}
