import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { Article } from "@/models/Article";
import { calculateTrendingScore, estimateReadingTime, generateSlug } from "@/lib/trending";

export async function GET(
  req: NextRequest,
  { params }: { params: { slug: string } }
) {
  try {
    await connectDB();
    const { slug } = params;
    const article = await Article.findOne({ slug });
    if (!article) {
      return NextResponse.json({ error: "Article not found" }, { status: 404 });
    }


    article.views += 1;
    article.trendingScore = calculateTrendingScore(article);
    await article.save();

    return NextResponse.json(article);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch article" }, { status: 500 });
  }
}

export async function PUT(
  req: NextRequest,
  { params }: { params: { slug: string } }
) {
  try {
    await connectDB();
    const { slug } = params;
    const body = await req.json();

    if (body.title) {
      body.slug = generateSlug(body.title);
    }
    if (body.content) {
      body.readingTime = estimateReadingTime(body.content);
    }

    const article = await Article.findOneAndUpdate({ slug }, body, { new: true });
    if (!article) {
      return NextResponse.json({ error: "Article not found" }, { status: 404 });
    }

    article.trendingScore = calculateTrendingScore(article);
    await article.save();

    return NextResponse.json(article);
  } catch (error) {
    return NextResponse.json({ error: "Failed to update article" }, { status: 500 });
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: { slug: string } }
) {
  try {
    await connectDB();
    const { slug } = params;
    const article = await Article.findOneAndDelete({ slug });
    if (!article) {
      return NextResponse.json({ error: "Article not found" }, { status: 404 });
    }
    return NextResponse.json({ message: "Article deleted" });
  } catch (error) {
    return NextResponse.json({ error: "Failed to delete article" }, { status: 500 });
  }
}
