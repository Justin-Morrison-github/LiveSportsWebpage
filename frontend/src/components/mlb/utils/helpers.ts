/**
 * Formats a date string "YYYY-MM-DD" to "Month D, YYYY"
 */
export function formatDate(dateStr: string): string {
    const date = new Date(dateStr); // Date constructor can parse "YYYY-MM-DD"
    return new Intl.DateTimeFormat("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
    }).format(date);
}

/**
 * Formats a time string "HH:MM:SSZ" to "h:mm A.M./P.M."
 */
export function formatTime(timeStr: string): string {
    // Combine with an arbitrary date to create a valid Date object
    const date = new Date(`1970-01-01T${timeStr.trim()}`);
    return new Intl.DateTimeFormat("en-US", {
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
    }).format(date);
}