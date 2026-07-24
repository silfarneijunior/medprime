import { NextResponse } from "next/server";

// GET /api/health
export function GET() {
  return NextResponse.json({ status: "ok" });
}
