/**
 * Small build-time helpers shared by the diagram components (run in Astro
 * frontmatter, not in the browser).
 */

/** Colour families a diagram element can use; each maps to theme variables in custom.css. */
export type Tone = 'neutral' | 'accent' | 'blue' | 'amber' | 'green' | 'red' | 'purple';

/**
 * Split text into at most `maxLines` lines of about `maxChars` characters,
 * breaking at spaces. Overflow is cut with an ellipsis (the full text always
 * appears in the diagram's details list).
 */
export function wrapText(text: string, maxChars: number, maxLines = 2): string[] {
	const words = text.split(/\s+/).filter(Boolean);
	const lines: string[] = [];
	let line = '';
	for (const word of words) {
		const next = line ? `${line} ${word}` : word;
		if (next.length <= maxChars || !line) {
			line = next;
		} else {
			lines.push(line);
			line = word;
		}
	}
	if (line) lines.push(line);
	const out = lines.slice(0, maxLines).map((l) => (l.length > maxChars ? `${l.slice(0, maxChars - 1)}…` : l));
	if (lines.length > maxLines) {
		const lastLine = out[maxLines - 1];
		out[maxLines - 1] = lastLine.length >= maxChars ? `${lastLine.slice(0, maxChars - 1)}…` : `${lastLine}…`;
	}
	return out;
}

/** Rough rendered width of a line of SVG text, in user units. */
export const textWidth = (text: string, fontSize: number) => text.length * fontSize * 0.56;

export const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

/** End text with a full stop unless it already ends with punctuation. */
export const sentence = (text: string) => (/[.!?…:)]$/.test(text.trim()) ? text.trim() : `${text.trim()}.`);

/** Format a token count with thousands separators (e.g. 22225 -> "22,225"). */
export const formatNumber = (n: number) => n.toLocaleString('en-US');
