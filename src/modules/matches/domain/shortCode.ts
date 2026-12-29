/** For teams the provider gives no code: "Remo Stars" becomes "REM" */
export const shortCode = (name: string): string | null => name.replace(/[^A-Za-z]/g, "").slice(0, 3).toUpperCase() || null;
