import { describe, expect, it } from "vitest";
import { mockPackages } from "@/lib/mockPackages";
import { GET } from "@/app/api/health/route";

describe("GET /api/health", () => {
  it("returns deployment smoke-test metadata", async () => {
    const response = await GET();
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(body).toMatchObject({
      status: "ok",
      app: "VibeTrip",
      supplierMode: "mock",
      packageCount: mockPackages.length,
      liveBookable: false
    });
    expect(new Date(body.timestamp).toString()).not.toBe("Invalid Date");
  });
});
