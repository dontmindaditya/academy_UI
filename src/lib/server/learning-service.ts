/**
 * TEMPORARY ADAPTER STUB
 * Replace this file with the real backend implementation from your backend repository.
 * See docs/ui-handoff.md and docs/openapi.json for the production contract.
 */
const disabled = async (..._args: any[]): Promise<any> => ({ error: "Backend not configured." });
export const learningService: Record<string, any> = new Proxy({}, { get: () => disabled });
