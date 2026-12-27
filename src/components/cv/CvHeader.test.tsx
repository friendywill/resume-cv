// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { CvHeader } from "./CvHeader";

describe("CvHeader", () => {
	beforeEach(() => {
		render(<CvHeader sections={[{ id: "work", title: "Work", html: "" }]} />);
	});
	afterEach(cleanup);

	it.each([
		["Download PDF", "/resume.pdf"],
		["Download Markdown", "/RESUME.md"],
	])("offers %s as a download", (name, href) => {
		const link = screen.getByRole("link", { name });

		expect(link.getAttribute("href")).toBe(href);
		expect(link.hasAttribute("download")).toBe(true);
	});

	it("does not download contact links", () => {
		const link = screen.getByRole("link", { name: "github.com/friendywill" });

		expect(link.hasAttribute("download")).toBe(false);
	});

	it("links to sections and marks the current one", () => {
		const link = screen.getByRole("link", { name: "Work" });

		expect(link.getAttribute("href")).toBe("#work");
		expect(link.getAttribute("aria-current")).toBe("location");
	});
});
