/**
 * TEMPORARY ADAPTER STUB
 * Replace this file with the real backend implementation from your backend repository.
 * See docs/ui-handoff.md and docs/openapi.json for the production contract.
 */
export async function getDownloadableLessonFile(..._args: any[]): Promise<any> { return null; }
export async function getLessonUploadPolicy(..._args: any[]): Promise<any> { return { maxBytes: 0, allowedTypes: [] }; }
export async function getProtectedDocumentPage(..._args: any[]): Promise<any> { return null; }
export async function getStaffLessonFile(..._args: any[]): Promise<any> { return null; }
export async function uploadLessonFile(..._args: any[]): Promise<any> { return { error: "File upload backend not configured." }; }
