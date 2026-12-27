import { useEffect, useId, useRef } from "react";

import type { CustomIconType } from "#/types/icon";
import styles from "./GlowIcon.module.css";

/** All icons are drawn on a 24 by 24 grid. */
const gridSize = 24;
const glowRadius = 32;

type GlowIconProps = {
	Icon: CustomIconType;
	/** Width and height in pixels. */
	size?: number;
	/** Tooltip, if it should differ from the name of the icon. */
	title?: string;
};

/**
 * An icon with a glow that follows the mouse while its link is hovered, or the
 * mouse is near an element marked with `data-glow="near"` around it. CSS
 * cannot clip a gradient to an SVG's shape as it can with text, so the icon is
 * painted with an SVG gradient that is moved to the mouse position.
 */
export function GlowIcon({ Icon, size = 16, title }: GlowIconProps) {
	const gradientId = useId();
	const iconRef = useRef<SVGSVGElement>(null);
	const gradientRef = useRef<SVGRadialGradientElement>(null);

	useEffect(() => {
		const follow = (event: PointerEvent) => {
			const icon = iconRef.current;
			const gradient = gradientRef.current;
			if (!icon || !gradient) return;

			const { left, top } = icon.getBoundingClientRect();
			const scale = gridSize / size;
			gradient.setAttribute("cx", String((event.clientX - left) * scale));
			gradient.setAttribute("cy", String((event.clientY - top) * scale));
		};

		window.addEventListener("pointermove", follow, { passive: true });
		return () => window.removeEventListener("pointermove", follow);
	}, [size]);

	return (
		<>
			<svg aria-hidden="true" width={0} height={0} className="absolute">
				<radialGradient
					ref={gradientRef}
					id={gradientId}
					gradientUnits="userSpaceOnUse"
					r={(glowRadius * gridSize) / size}
				>
					<stop offset="0" className={styles.glow} />
					<stop offset="1" className={styles.base} />
				</radialGradient>
			</svg>
			<Icon
				ref={iconRef}
				size={size}
				title={title}
				color={`url(#${gradientId})`}
				aria-hidden="true"
				className="shrink-0"
			/>
		</>
	);
}
