/**
 * TEMPORARY ADAPTER STUB
 * Replace this file with the real backend implementation from your backend repository.
 * See docs/ui-handoff.md and docs/openapi.json for the production contract.
 */
export async function getAcademyOrders(_academyId?: string, _opts?: any): Promise<any> {
  return { items: [], nextCursor: null };
}
export async function getSalesSummary(_academyId?: string): Promise<any> {
  return { totalRevenueCents: 0, totalOrders: 0, totalRefundsCents: 0, currency: "USD" };
}
export async function getSupportedCurrencies(): Promise<Array<{ code: string; name: string; symbol: string }>> {
  return [
    { code: "USD", name: "US Dollar", symbol: "$" },
    { code: "EUR", name: "Euro", symbol: "€" },
    { code: "GBP", name: "British Pound", symbol: "£" },
    { code: "INR", name: "Indian Rupee", symbol: "₹" },
  ];
}
export async function refundAcademyOrder(..._args: any[]): Promise<any> {
  return { error: "Payments are currently disabled." };
}
export async function updateAcademyCurrency(..._args: any[]): Promise<any> {
  return { error: "Backend not configured." };
}
