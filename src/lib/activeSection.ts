export type SectionPosition = {
	id: string;
	/** Distance from the top of the viewport, in pixels. */
	top: number;
};

type ScrollState = {
	/** A section counts as reached once it is above this line. */
	line: number;
	isAtBottom: boolean;
	/** The section in the URL hash, if any. */
	targetId?: string;
};

/** Finds the section being read. */
export function findActiveSection(
	positions: SectionPosition[],
	{ line, isAtBottom, targetId }: ScrollState,
): string | undefined {
	const reached = positions.filter(({ top }) => top <= line).at(-1);
	if (!isAtBottom) return (reached ?? positions[0])?.id;

	// The last sections can be too short to ever scroll up to the line. Prefer
	// the one that was navigated to, otherwise the end of the page is the last.
	const target = positions.find(({ id, top }) => id === targetId && top > line);
	return (target ?? positions.at(-1))?.id;
}
