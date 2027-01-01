/**
 * TEMPORARY ADAPTER STUB
 * Replace this file with the real backend implementation from your backend repository.
 * See docs/ui-handoff.md and docs/openapi.json for the production contract.
 */
const notFound = async () => new Response("Not found", { status: 404 });
export async function getAcademyAsset(_academyId?: string, _id?: string): Promise<any> { return null; }
export async function getCourseCover(_academyId?: string, _id?: string): Promise<any> { return null; }
export async function getPublicBrandAsset(_id?: string): Promise<any> { return null; }
export async function getPublicCourseCover(_id?: string): Promise<any> { return null; }
export const _unused = notFound;
