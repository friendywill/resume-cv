// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { MobileContents } from "./MobileContents";

describe("MobileContents", () => {
	afterEach(cleanup);

	it("has a button for a menu that closes when a section is chosen", () => {
		render(
			<MobileContents sections={[{ id: "work", title: "Work", html: "" }]} />,
		);
		const menu = screen.getByRole("navigation", { hidden: true });
		// jsdom does not implement popovers.
		const hidePopover = vi.fn();
		menu.hidePopover = hidePopover;

		const button = screen.getByRole("button", { name: "Contents" });
		expect(button.getAttribute("popovertarget")).toBe(menu.id);

		fireEvent.click(screen.getByRole("link", { name: "Work", hidden: true }));
		expect(hidePopover).toHaveBeenCalled();
	});
});
