import { useEffect, useRef } from "react";

import { trackGlow } from "#/lib/trackGlow";
import styles from "./Spotlight.module.css";

/**
 * A soft pool of colour behind the content that follows the mouse. Also drives
 * the smaller glows of the elements on top of it.
 */
export function Spotlight() {
	const ref = useRef<HTMLDivElement>(null);

	useEffect(() => {
		// Written straight to the DOM so that moving the mouse never
		// re-renders React.
		const follow = (event: PointerEvent) => {
			const element = ref.current;
			if (!element || event.pointerType !== "mouse") return;

			element.style.setProperty("--spotlight-x", `${event.clientX}px`);
			element.style.setProperty("--spotlight-y", `${event.clientY}px`);
			element.dataset.active = "true";
		};
		const hide = () => {
			delete ref.current?.dataset.active;
		};

		window.addEventListener("pointermove", follow, { passive: true });
		document.documentElement.addEventListener("pointerleave", hide);
		return () => {
			window.removeEventListener("pointermove", follow);
			document.documentElement.removeEventListener("pointerleave", hide);
		};
	}, []);

	useEffect(() => trackGlow(), []);

	return <div ref={ref} aria-hidden="true" className={styles.spotlight} />;
}
