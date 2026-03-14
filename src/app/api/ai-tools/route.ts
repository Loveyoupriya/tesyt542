import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { AITool } from "@/models/AITool";

export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const { searchParams } = new URL(req.url);
    const category = searchParams.get("category");

    const query: Record<string, unknown> = {};
    if (category && category !== "all") query.category = category;

    const tools = await AITool.find(query).sort({ createdAt: -1 }).lean();
    return NextResponse.json({ tools });
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch AI tools" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const body = await req.json();
    const tool = await AITool.create(body);
    return NextResponse.json(tool, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Failed to create AI tool" }, { status: 500 });
  }
}
