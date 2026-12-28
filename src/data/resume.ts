export const resumeFile = process.env.NEXT_PUBLIC_RESUME_FILE ?? "";
export const resumeUrl = resumeFile ? `/${encodeURIComponent(resumeFile)}` : "";
