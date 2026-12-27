import { marked, type Token } from "marked";

import type { ResumeSection } from "#/types/resume";

/**
 * Splits the resume into one section per second-level heading. The top-level
 * heading is dropped, as the page header already shows the name.
 */
export function parseResumeSections(markdown: string): ResumeSection[] {
	const groups: { title: string | null; tokens: Token[] }[] = [];

	for (const token of marked.lexer(markdown)) {
		if (token.type === "space") continue;
		if (token.type === "heading" && token.depth === 1) continue;
		if (token.type === "heading" && token.depth === 2) {
			groups.push({ title: token.text, tokens: [] });
			continue;
		}
		// Content ahead of the first heading still needs somewhere to go.
		if (groups.length === 0) groups.push({ title: null, tokens: [] });
		groups[groups.length - 1].tokens.push(token);
	}

	return groups.map(({ title, tokens }) => ({
		title,
		html: marked.parser(tokens),
	}));
}
