/**
 * TEMPORARY ADAPTER STUB
 * Replace this file with the real backend implementation from your backend repository.
 * See docs/ui-handoff.md and docs/openapi.json for the production contract.
 */
export async function getAuthorizedVideoPiece(..._args: any[]): Promise<any> { return null; }
export async function getVideoUploadSession(..._args: any[]): Promise<any> { return null; }
export async function handleVideoUploadRequest(..._args: any[]): Promise<Response> {
  return new Response(JSON.stringify({ error: "Video upload backend not configured." }), {
    status: 503,
    headers: { "Content-Type": "application/json" },
  });
}
