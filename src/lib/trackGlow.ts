/** How close the mouse must be to text for it to glow, in pixels. */
const reach = 32;

/**
 * Text that glows when the mouse gets near. Headings and text inside
 * `data-glow-content` come from markdown, so they cannot be marked themselves.
 */
const nearSelector = [
	'[data-glow="near"]',
	"[data-glow-content] :is(h2, h3, h4, li, p)",
].join(",");

/** Elements that glow on hover, and glowing parts of hovered elements. */
const hoverSelector = "[data-glow]:hover, :hover > [data-glow]";

function isWithinReach(rect: DOMRect, x: number, y: number): boolean {
	return (
		x >= rect.left - reach &&
		x <= rect.right + reach &&
		y >= rect.top - reach &&
		y <= rect.bottom + reach
	);
}

function findAll(selector: string, root: ParentNode = document) {
	return [...root.querySelectorAll<HTMLElement>(selector)];
}

/**
 * Publishes the mouse position to glowing elements, relative to each of them,
 * as `--glow-x` and `--glow-y`. Text near the mouse is also marked with
 * `data-near`. Returns a function that stops tracking.
 */
export function trackGlow(): () => void {
	let mouse: { x: number; y: number } | undefined;

	const update = () => {
		if (!mouse) return;

		const { x, y } = mouse;
		// Measure everything before writing, to avoid repeated layouts.
		const texts = findAll(nearSelector).map((element) => ({
			element,
			isNear: isWithinReach(element.getBoundingClientRect(), x, y),
		}));
		const near = texts
			.filter(({ isNear }) => isNear)
			.flatMap(({ element }) => [element, ...findAll("[data-glow]", element)]);
		const positions = [...new Set([...near, ...findAll(hoverSelector)])].map(
			(element) => ({ element, rect: element.getBoundingClientRect() }),
		);

		for (const { element, isNear } of texts) {
			element.toggleAttribute("data-near", isNear);
		}
		for (const { element, rect } of positions) {
			element.style.setProperty("--glow-x", `${x - rect.left}px`);
			element.style.setProperty("--glow-y", `${y - rect.top}px`);
		}
	};
	const follow = (event: PointerEvent) => {
		if (event.pointerType !== "mouse") return;

		mouse = { x: event.clientX, y: event.clientY };
		update();
	};
	const clear = () => {
		mouse = undefined;
		for (const element of findAll("[data-near]")) {
			element.removeAttribute("data-near");
		}
	};

	const controller = new AbortController();
	const options = { passive: true, signal: controller.signal };
	window.addEventListener("pointermove", follow, options);
	// Scrolling moves elements under a mouse that is standing still.
	window.addEventListener("pointerover", follow, options);
	window.addEventListener("scroll", update, options);
	document.documentElement.addEventListener("pointerleave", clear, options);
	return () => {
		controller.abort();
		clear();
	};
}
