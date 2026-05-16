import { NextResponse } from "next/server";
import { createRegistryItem } from "@/lib/styles-md/registry";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ item: string }> },
) {
  const { item } = await params;
  const registryItem = createRegistryItem(item);

  if (!registryItem) {
    return NextResponse.json(
      { error: "Unknown styles-md registry item." },
      { status: 404 },
    );
  }

  return NextResponse.json(registryItem);
}
