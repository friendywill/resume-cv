import * as React from "react";

import type { CustomIconType, IconProps } from "#/types/icon";

export const DownloadIcon: CustomIconType = React.forwardRef<
	SVGSVGElement,
	IconProps
>(({ title = "Download", color, size, width, height, ...props }, ref) => (
	<svg
		ref={ref}
		xmlns="http://www.w3.org/2000/svg"
		width={size ?? width ?? 24}
		height={size ?? height ?? 24}
		viewBox="0 0 24 24"
		fill="none"
		stroke={color ?? "currentColor"}
		strokeWidth={2.25}
		strokeLinecap="round"
		strokeLinejoin="round"
		{...props}
	>
		<title>{title}</title>
		<path d="M12 3v12m-5-5 5 5 5-5M4 20h16" />
	</svg>
));
