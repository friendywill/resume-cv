// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { trackGlow } from "./trackGlow";

function movePointer(pointerType: string, clientX: number, clientY: number) {
	const event = new MouseEvent("pointermove", { clientX, clientY });
	Object.defineProperty(event, "pointerType", { value: pointerType });
	window.dispatchEvent(event);
}

describe("trackGlow", () => {
	let element: HTMLElement;
	let stop: () => void;
	let top = 20;

	beforeEach(() => {
		top = 20;
		element = document.createElement("p");
		element.dataset.glow = "near";
		// jsdom has no layout, so the position has to be provided.
		element.getBoundingClientRect = () => new DOMRect(10, top, 100, 100);
		document.body.append(element);
		stop = trackGlow();
	});
	afterEach(() => {
		stop();
		element.remove();
	});

	const position = () => [
		element.style.getPropertyValue("--glow-x"),
		element.style.getPropertyValue("--glow-y"),
	];
	const isNear = () => element.hasAttribute("data-near");

	it("publishes the mouse position relative to the element", () => {
		movePointer("mouse", 50, 70);

		expect(position()).toEqual(["40px", "50px"]);
	});

	it("marks text shortly before the mouse reaches it", () => {
		movePointer("mouse", 130, 70);
		expect(isNear()).toBe(true);

		movePointer("mouse", 200, 70);
		expect(isNear()).toBe(false);
	});

	it("follows elements that scroll under a still mouse", () => {
		movePointer("mouse", 50, 70);
		top = -30;
		window.dispatchEvent(new Event("scroll"));
		expect(position()).toEqual(["40px", "100px"]);

		top = -500;
		window.dispatchEvent(new Event("scroll"));
		expect(isNear()).toBe(false);
	});

	it("unmarks text when the mouse leaves the page", () => {
		movePointer("mouse", 50, 70);
		document.documentElement.dispatchEvent(new Event("pointerleave"));

		expect(isNear()).toBe(false);
	});

	it("ignores touch, and stops when asked", () => {
		movePointer("touch", 50, 70);
		stop();
		movePointer("mouse", 50, 70);

		expect(position()).toEqual(["", ""]);
		expect(isNear()).toBe(false);
	});
});
