// Formats a content date ("2026-10-07" in frontmatter) like "7 Oct 2026" (en) or "7 de out. de 2026" (pt).
// Frontmatter dates are parsed as UTC midnight, so format in UTC too; otherwise a build
// machine west of Greenwich would show the previous day.
export function formatDate(
	date: Date,
	month: 'short' | 'long' = 'short',
	locale: 'en' | 'pt' = 'en',
): string {
	return date.toLocaleDateString(locale === 'pt' ? 'pt-BR' : 'en-GB', {
		day: 'numeric',
		month,
		year: 'numeric',
		timeZone: 'UTC',
	});
}

// "2026-10-07", for <time datetime>
export function isoDate(date: Date): string {
	return date.toISOString().slice(0, 10);
}
