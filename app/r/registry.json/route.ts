import { NextResponse } from "next/server";

export function GET(request: Request) {
  const origin = new URL(request.url).origin;

  return NextResponse.json({
    "$schema": "https://ui.shadcn.com/schema/registry.json",
    name: "styles-md",
    homepage: origin,
    items: [],
  });
}
