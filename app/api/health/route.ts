import { NextResponse } from "next/server";
import packageJson from "@/package.json";
import { mockPackages } from "@/lib/mockPackages";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json({
    status: "ok",
    app: "VibeTrip",
    version: packageJson.version,
    supplierMode: "mock",
    packageCount: mockPackages.length,
    liveBookable: false,
    timestamp: new Date().toISOString()
  });
}
