// Chatbot runs fully client-side — this API route is not used.
// Kept as a placeholder to avoid 404 errors if the route is ever hit.

export async function GET() {
  return new Response(JSON.stringify({ status: 'ok' }), {
    headers: { 'Content-Type': 'application/json' },
  });
}
