import { API_URL } from "@/lib/api";

// Share only the public count. Visitor-specific writes still go to the API.
export async function GET(request: Request) {
  if (new URL(API_URL).origin === new URL(request.url).origin) {
    return Response.json({ success: false }, { status: 503 });
  }
  try {
    const response = await fetch(`${API_URL}/api/mascot/pats`, {
      cache: "no-store",
      signal: AbortSignal.timeout(4000),
    });
    const count = response.ok && (await response.json()).data?.count;
    if (Number.isSafeInteger(count) && count >= 0) {
      return Response.json({ success: true, data: { count } }, {
        headers: { "Cache-Control": "public, s-maxage=15, stale-while-revalidate=30" },
      });
    }
  } catch {
    // The portrait stays interactive when the counter is unavailable.
  }
  return Response.json({ success: false }, { status: 503 });
}
