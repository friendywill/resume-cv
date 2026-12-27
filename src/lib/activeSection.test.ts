import { describe, expect, it } from "vitest";

import { findActiveSection } from "./activeSection";

const positions = [
	{ id: "intro", top: -300 },
	{ id: "work", top: 50 },
	{ id: "kfc", top: 400 },
	{ id: "volunteering", top: 600 },
];

describe("findActiveSection", () => {
	it("picks the last section above the line", () => {
		const state = { line: 200, isAtBottom: false };

		expect(findActiveSection(positions, state)).toBe("work");
	});

	it("picks the first section before any is reached", () => {
		const state = { line: -500, isAtBottom: false };

		expect(findActiveSection(positions, state)).toBe("intro");
	});

	it("picks the last section at the bottom of the page", () => {
		const state = { line: 200, isAtBottom: true };

		expect(findActiveSection(positions, state)).toBe("volunteering");
	});

	it("prefers the linked section at the bottom of the page", () => {
		const state = { line: 200, isAtBottom: true, targetId: "kfc" };

		expect(findActiveSection(positions, state)).toBe("kfc");
	});

	it("handles a page without sections", () => {
		const state = { line: 200, isAtBottom: true };

		expect(findActiveSection([], state)).toBeUndefined();
	});
});
