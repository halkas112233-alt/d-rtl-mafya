import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json(
    {
      status: "ok",
      app: "dortlu-mafya",
      phase: 1,
      timestamp: new Date().toISOString(),
    },
    { status: 200 },
  );
}
