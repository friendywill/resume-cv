const durationMs = 350;
const interruptingEvents = ["wheel", "touchstart", "keydown", "pointerdown"];

function easeInOut(progress: number): number {
	return progress < 0.5 ? 4 * progress ** 3 : 1 - (2 - 2 * progress) ** 3 / 2;
}

/**
 * Scrolls to a section with a short animation, then updates the URL hash. The
 * browser's own smooth scrolling is not used, as its speed cannot be set and
 * the router overrides it with a jump when the hash changes.
 *
 * Any scrolling, tapping or typing by the user stops the animation.
 */
export function scrollToSection(section: HTMLElement): void {
	const finish = () => {
		// Real hash navigation keeps the back button working, and moves keyboard
		// focus to the section.
		window.location.hash = section.id;
	};
	if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
		finish();
		return;
	}

	const start = window.scrollY;
	const margin =
		Number.parseFloat(getComputedStyle(section).scrollMarginTop) || 0;
	const end = Math.max(
		0,
		Math.min(
			start + section.getBoundingClientRect().top - margin,
			document.documentElement.scrollHeight - window.innerHeight,
		),
	);
	const controller = new AbortController();
	const { signal } = controller;
	for (const event of interruptingEvents) {
		window.addEventListener(event, () => controller.abort(), {
			signal,
			passive: true,
		});
	}

	let startTime: number | undefined;
	const step = (time: number) => {
		if (signal.aborted) return;

		startTime ??= time;
		const progress = Math.min((time - startTime) / durationMs, 1);
		window.scrollTo(0, start + (end - start) * easeInOut(progress));
		if (progress < 1) {
			requestAnimationFrame(step);
			return;
		}
		controller.abort();
		finish();
	};
	requestAnimationFrame(step);
}
