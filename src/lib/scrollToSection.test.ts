// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { scrollToSection } from "./scrollToSection";

const animationMs = 600;

function wait(ms: number): Promise<void> {
	return new Promise((resolve) => setTimeout(resolve, ms));
}

describe("scrollToSection", () => {
	const scrollTo = vi.fn();
	let isMotionReduced = false;
	let section: HTMLElement;

	beforeEach(() => {
		isMotionReduced = false;
		window.location.hash = "";
		scrollTo.mockClear();
		// jsdom has no layout, so it implements neither of these.
		vi.stubGlobal("scrollTo", scrollTo);
		vi.stubGlobal("matchMedia", () => ({ matches: isMotionReduced }));
		section = document.createElement("section");
		section.id = "work";
		document.body.append(section);
	});
	afterEach(() => {
		section.remove();
		vi.unstubAllGlobals();
	});

	it("animates, then updates the URL", async () => {
		scrollToSection(section);
		expect(window.location.hash).toBe("");

		await wait(animationMs);
		expect(scrollTo.mock.calls.length).toBeGreaterThan(2);
		expect(window.location.hash).toBe("#work");
	});

	it("skips the animation when reduced motion is preferred", () => {
		isMotionReduced = true;
		scrollToSection(section);

		expect(scrollTo).not.toHaveBeenCalled();
		expect(window.location.hash).toBe("#work");
	});

	it("stops when the user scrolls", async () => {
		scrollToSection(section);
		window.dispatchEvent(new Event("wheel"));

		await wait(animationMs);
		expect(scrollTo).not.toHaveBeenCalled();
		expect(window.location.hash).toBe("");
	});
});
