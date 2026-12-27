import { type MarkedToken, marked, type Token } from "marked";
import pdfmake from "pdfmake";
import type {
	Content,
	ContentText,
	TDocumentDefinitions,
} from "pdfmake/interfaces";

import { contactDetails, resumeName, resumeTitle, siteOrigin } from "./contact";

const accentColor = "#2563eb";
const mutedColor = "#64748b";
const borderColor = "#e2e8f0";
const contentWidth = 495;
/** Longer links might not fit on one line, so they have to wrap. */
const maxUnbrokenLinkLength = 80;

type InlineStyle = Pick<
	ContentText,
	"bold" | "italics" | "link" | "color" | "decoration" | "noWrap"
>;

/**
 * pdfmake splits text wherever a line could break, such as at spaces and
 * slashes, and makes every piece a separate link. Preventing breaks keeps a
 * link in one piece, so that hovering it highlights all of it.
 */
function createLinkStyle(label: string, href: string): InlineStyle {
	return {
		link: href,
		color: accentColor,
		noWrap: label.length <= maxUnbrokenLinkLength,
	};
}

// `Token` includes a catch-all for marked extensions, which are not used here.
function toMarkedTokens(tokens: Token[] | undefined): MarkedToken[] {
	return (tokens ?? []) as MarkedToken[];
}

// Failing the build is better than silently dropping content from the CV.
function failOnUnsupported(token: MarkedToken): never {
	throw new Error(`Unsupported markdown in PDF: "${token.type}" ${token.raw}`);
}

function renderInline(
	tokens: Token[] | undefined,
	style: InlineStyle = {},
): ContentText[] {
	return toMarkedTokens(tokens).flatMap((token): ContentText[] => {
		switch (token.type) {
			case "text":
				if (token.tokens) return renderInline(token.tokens, style);
				return [{ ...style, text: token.text.replace(/\s+/g, " ") }];
			case "escape":
			case "codespan":
				return [{ ...style, text: token.text }];
			case "br":
				return [{ text: "\n" }];
			case "strong":
				return renderInline(token.tokens, { ...style, bold: true });
			case "em":
				return renderInline(token.tokens, { ...style, italics: true });
			case "link":
				return renderInline(token.tokens, {
					...style,
					...createLinkStyle(token.text, new URL(token.href, siteOrigin).href),
				});
			default:
				return failOnUnsupported(token);
		}
	});
}

function renderBlocks(tokens: Token[]): Content[] {
	return toMarkedTokens(tokens).flatMap((token): Content[] => {
		switch (token.type) {
			case "space":
				return [];
			case "heading":
				return [
					{
						text: renderInline(token.tokens),
						style: token.depth <= 2 ? "section" : "subsection",
						headlineLevel: token.depth,
					},
				];
			case "paragraph":
				return [{ text: renderInline(token.tokens), style: "paragraph" }];
			case "text":
				return [{ text: renderInline([token]) }];
			case "list": {
				const items = token.items.map(
					(item): Content => ({
						stack: renderBlocks(item.tokens),
						margin: [0, 0, 0, 2],
					}),
				);
				return [
					token.ordered
						? { ol: items, style: "list" }
						: { ul: items, style: "list" },
				];
			}
			default:
				return failOnUnsupported(token);
		}
	});
}

function renderHeader(): Content[] {
	const links = contactDetails.flatMap(
		({ label, href }, index): ContentText[] => [
			...(index > 0 ? [{ text: "  |  ", color: mutedColor }] : []),
			{ text: label, ...createLinkStyle(label, href) },
		],
	);

	return [
		{ text: resumeName, style: "name" },
		{ text: resumeTitle, color: mutedColor, margin: [0, 2, 0, 4] },
		{ text: links },
		{
			canvas: [
				{
					type: "line",
					x1: 0,
					y1: 0,
					x2: contentWidth,
					y2: 0,
					lineColor: borderColor,
				},
			],
			margin: [0, 8, 0, 0],
		},
	];
}

export function createResumeDefinition(markdown: string): TDocumentDefinitions {
	// The top-level heading is the name, which the header already shows.
	const body = marked
		.lexer(markdown)
		.filter((token) => !(token.type === "heading" && token.depth === 1));

	return {
		info: { title: `${resumeName} - CV`, author: resumeName },
		pageSize: "A4",
		pageMargins: [50, 45, 50, 45],
		content: [...renderHeader(), ...renderBlocks(body)],
		defaultStyle: { font: "Helvetica", fontSize: 10, lineHeight: 1.2 },
		styles: {
			name: { fontSize: 22, bold: true },
			section: { fontSize: 14, bold: true, margin: [0, 12, 0, 4] },
			subsection: { fontSize: 11, bold: true, margin: [0, 6, 0, 3] },
			paragraph: { margin: [0, 0, 0, 5] },
			list: { margin: [0, 0, 0, 4] },
		},
		// Keep headings on the same page as the content they introduce.
		pageBreakBefore: (node, { getFollowingNodesOnPage }) =>
			node.headlineLevel !== undefined &&
			getFollowingNodesOnPage().length === 0,
	};
}

// Built into every PDF reader, so no font files need to be shipped.
const helvetica = {
	normal: "Helvetica",
	bold: "Helvetica-Bold",
	italics: "Helvetica-Oblique",
	bolditalics: "Helvetica-BoldOblique",
};

export async function generateResumePdf(markdown: string): Promise<Buffer> {
	const fontNames = Object.values(helvetica);

	pdfmake.setFonts({ Helvetica: helvetica });
	// The document is text only, so it needs nothing beyond its fonts.
	pdfmake.setUrlAccessPolicy(() => false);
	pdfmake.setLocalAccessPolicy((path) => fontNames.includes(path));

	return pdfmake.createPdf(createResumeDefinition(markdown)).getBuffer();
}
