import { describe, expect, it } from "vitest";

import { createResumeMarkdown } from "./resumeMarkdown";

describe("createResumeMarkdown", () => {
	it("adds the job titles and links between the name and the content", () => {
		const [name, titles, links, ...body] = createResumeMarkdown(
			"# William Friend\r\n\r\n## Skills\r\n\r\nGit\r\n",
		).split("\n\n");

		expect(name).toBe("# William Friend");
		expect(titles).toContain("Software Engineer");
		expect(links).toContain("[will@friendy.dev](mailto:will@friendy.dev)");
		expect(links).toContain("(https://github.com/friendywill)");
		expect(links).toContain("(https://www.linkedin.com/in/friendywill/)");
		expect(body).toEqual(["## Skills", "Git\n"]);
	});

	it("makes only site-relative links absolute", () => {
		const markdown = createResumeMarkdown(
			"[cert](/cert.pdf) [other](https://example.com/a)",
		);

		expect(markdown).toContain("[cert](https://will.friendy.dev/cert.pdf)");
		expect(markdown).toContain("[other](https://example.com/a)");
	});

	it("adds the name when the resume does not start with it", () => {
		const markdown = createResumeMarkdown("## Skills\n");

		expect(markdown.startsWith("# William Friend\n\n")).toBe(true);
		expect(markdown.endsWith("\n\n## Skills\n")).toBe(true);
	});
});
