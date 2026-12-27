import { readFile } from "node:fs/promises";
import { describe, expect, it } from "vitest";

import { createResumeDefinition, generateResumePdf } from "./resumePdf";

function render(markdown: string): string {
	return JSON.stringify(createResumeDefinition(markdown).content);
}

describe("createResumeDefinition", () => {
	it("shows the name once, dropping the top-level heading", () => {
		const content = render("# William Friend\n\n## Skills");

		expect(content.match(/"William Friend"/g)).toHaveLength(1);
		expect(content).toContain('"Skills"');
	});

	it("includes contact details", () => {
		expect(render("")).toContain("mailto:will@friendy.dev");
	});

	it("makes site-relative links absolute", () => {
		expect(render("[cert](/cert.pdf)")).toContain(
			'"link":"https://will.friendy.dev/cert.pdf"',
		);
	});

	it("keeps external links unchanged", () => {
		expect(render("[a](https://example.com/b)")).toContain(
			'"link":"https://example.com/b"',
		);
	});

	it("joins wrapped lines and keeps bold text in lists", () => {
		const content = render("- **Git** one\n  two");

		expect(content).toContain('"bold":true,"text":"Git"');
		expect(content).toContain('" one two"');
	});

	it("rejects markdown it cannot render", () => {
		expect(() => render("| a |\n| - |\n| b |")).toThrow(/Unsupported/);
	});
});

describe("generateResumePdf", () => {
	it("generates a PDF from the real resume", async () => {
		const pdf = await generateResumePdf(await readFile("RESUME.md", "utf8"));

		expect(pdf.subarray(0, 5).toString()).toBe("%PDF-");
	});
});
