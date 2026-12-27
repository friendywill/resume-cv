import * as React from "react";

import type { CustomIconType, IconProps } from "#/types/icon";

/**
 * Creates an icon with the same props as those from Simple Icons, for logos
 * that it does not include. The path must be drawn on a 24 by 24 grid.
 */
export function createIcon(name: string, path: string): CustomIconType {
	const Icon = React.forwardRef<SVGSVGElement, IconProps>(
		({ title = name, color, size, width, height, ...props }, ref) => (
			<svg
				ref={ref}
				xmlns="http://www.w3.org/2000/svg"
				width={size ?? width ?? 24}
				height={size ?? height ?? 24}
				viewBox="0 0 24 24"
				fill={color ?? "currentColor"}
				{...props}
			>
				<title>{title}</title>
				<path d={path} />
			</svg>
		),
	);
	Icon.displayName = `${name.replaceAll(" ", "")}Icon`;
	return Icon;
}
