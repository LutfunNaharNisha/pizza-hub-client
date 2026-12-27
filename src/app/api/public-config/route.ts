export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Tells the client which optional providers are configured on the server,
 * so the UI only renders a Google button when Google OAuth env vars exist
 * (otherwise the button errors with "Unable to create verification").
 */
export async function GET() {
  return Response.json(
    { google: Boolean(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET) },
    { headers: { "Cache-Control": "no-store" } }
  );
}
