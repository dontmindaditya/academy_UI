/**
 * TEMPORARY ADAPTER STUB
 * Replace this file with the real backend implementation from your backend repository.
 * See docs/ui-handoff.md and docs/openapi.json for the production contract.
 */
export function isStripeEnabled(): boolean {
  return Boolean(process.env.STRIPE_SECRET_KEY);
}
export async function getStripeConnection(_academyId?: string): Promise<any> {
  return { connected: false, status: "disabled" };
}
export function getSupportedCountries(): Array<{ code: string; name: string }> {
  return [
    { code: "US", name: "United States" },
    { code: "GB", name: "United Kingdom" },
    { code: "CA", name: "Canada" },
    { code: "IN", name: "India" },
  ];
}
export async function createStripeOnboardingLink(_academyId?: string, _country?: string): Promise<any> {
  throw new Error("Stripe backend not configured.");
}
