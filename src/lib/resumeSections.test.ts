import { describe, expect, it } from "vitest";

import { parseResumeSections } from "./resumeSections";

describe("parseResumeSections", () => {
	it("creates a section per second-level heading, in order", () => {
		const sections = parseResumeSections(
			"# Name\n\n## A\n\none\n\n## B\n\ntwo",
		);

		expect(sections).toEqual([
			{ id: "a", title: "A", html: "<p>one</p>\n" },
			{ id: "b", title: "B", html: "<p>two</p>\n" },
		]);
	});

	it("keeps deeper headings inside their section", () => {
		const [section] = parseResumeSections("## A\n\n### Sub\n\n- item");

		expect(section.html).toContain("<h3>Sub</h3>");
		expect(section.html).toContain("<li>item</li>");
	});

	it("keeps content that comes before the first heading", () => {
		expect(parseResumeSections("# Name\n\nhello\n\n## A")).toEqual([
			{ id: "section", title: null, html: "<p>hello</p>\n" },
			{ id: "a", title: "A", html: "" },
		]);
	});

	it("gives repeated headings different ids", () => {
		const ids = parseResumeSections("## Work Life\n\n## Work Life").map(
			({ id }) => id,
		);

		expect(ids).toEqual(["work-life", "work-life-2"]);
	});
});
