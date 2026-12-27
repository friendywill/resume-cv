import { describe, expect, it } from "vitest";

import { parseResumeSections } from "./resumeSections";

describe("parseResumeSections", () => {
	it("creates a section per second-level heading, in order", () => {
		const sections = parseResumeSections(
			"# Name\n\n## A\n\none\n\n## B\n\ntwo",
		);

		expect(sections).toEqual([
			{ title: "A", html: "<p>one</p>\n" },
			{ title: "B", html: "<p>two</p>\n" },
		]);
	});

	it("keeps deeper headings inside their section", () => {
		const [section] = parseResumeSections("## A\n\n### Sub\n\n- item");

		expect(section.html).toContain("<h3>Sub</h3>");
		expect(section.html).toContain("<li>item</li>");
	});

	it("keeps content that comes before the first heading", () => {
		expect(parseResumeSections("# Name\n\nhello\n\n## A")).toEqual([
			{ title: null, html: "<p>hello</p>\n" },
			{ title: "A", html: "" },
		]);
	});
});
