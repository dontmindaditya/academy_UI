/**
 * TEMPORARY ADAPTER STUB
 * Replace this file with the real backend implementation from your backend repository.
 * See docs/ui-handoff.md and docs/openapi.json for the production contract.
 */
export async function getPublicCertificate(_code?: string): Promise<any> {
  return null;
}
export async function generateCertificatePdf(_certificate?: any): Promise<Buffer> {
  throw new Error("Certificate PDF backend not configured.");
}
