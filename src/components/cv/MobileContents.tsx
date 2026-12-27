import { useRef } from "react";

import { ContentsList } from "#/components/cv/ContentsList";
import type { ResumeSection } from "#/types/resume";
import styles from "./MobileContents.module.css";

const menuId = "mobile-contents";

type MobileContentsProps = {
	sections: ResumeSection[];
};

/**
 * A menu button with the table of contents, for screens without room for it
 * beside the resume. As a popover, the browser closes it on Escape or a tap
 * outside, and tells assistive technology whether it is open.
 */
export function MobileContents({ sections }: MobileContentsProps) {
	const menuRef = useRef<HTMLElement>(null);

	return (
		<div className={`${styles.container} no-print lg:hidden`}>
			<button
				type="button"
				popoverTarget={menuId}
				aria-label="Contents"
				className="fixed top-4 right-4 z-10 grid size-11 cursor-pointer place-items-center rounded-md border border-control bg-bg text-text"
			>
				<svg
					aria-hidden="true"
					width={20}
					height={20}
					viewBox="0 0 24 24"
					stroke="currentColor"
					strokeWidth={2.25}
					strokeLinecap="round"
				>
					<path d="M4 6h16" className={styles.topLine} />
					<path d="M4 12h16" className={styles.middleLine} />
					<path d="M4 18h16" className={styles.bottomLine} />
				</svg>
			</button>
			<nav
				ref={menuRef}
				id={menuId}
				popover="auto"
				aria-label="Table of contents"
				className={`${styles.menu} rounded-md border border-border bg-bg p-4 text-text shadow-lg`}
			>
				<ContentsList
					sections={sections}
					onNavigate={() => menuRef.current?.hidePopover()}
				/>
			</nav>
		</div>
	);
}
