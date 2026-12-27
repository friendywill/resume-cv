import { type MouseEvent, useEffect, useState } from "react";

import glow from "#/components/ui/Glow.module.css";
import textGlow from "#/components/ui/TextGlow.module.css";
import { findActiveSection } from "#/lib/activeSection";
import { scrollToSection } from "#/lib/scrollToSection";
import type { ResumeSection } from "#/types/resume";
import styles from "./TableOfContents.module.css";

function readActiveSection(sections: ResumeSection[]): string | undefined {
	const positions = sections.flatMap(({ id }) => {
		const element = document.getElementById(id);
		return element ? [{ id, top: element.getBoundingClientRect().top }] : [];
	});
	const { scrollHeight } = document.documentElement;
	const isScrolled = window.scrollY > 0;

	return findActiveSection(positions, {
		line: window.innerHeight / 4,
		// Allow for fractional scroll positions on zoomed or scaled displays.
		isAtBottom:
			isScrolled && window.scrollY + window.innerHeight >= scrollHeight - 2,
		targetId: window.location.hash.slice(1),
	});
}

function handleClick(event: MouseEvent<HTMLAnchorElement>, id: string) {
	// Leave opening in a new tab or window to the browser.
	if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

	const section = document.getElementById(id);
	if (!section) return;

	event.preventDefault();
	scrollToSection(section);
}

type TableOfContentsProps = {
	sections: ResumeSection[];
};

export function TableOfContents({ sections }: TableOfContentsProps) {
	const [activeId, setActiveId] = useState(sections[0]?.id);

	useEffect(() => {
		const update = () =>
			setActiveId((current) => readActiveSection(sections) ?? current);

		update();
		window.addEventListener("scroll", update, { passive: true });
		window.addEventListener("resize", update);
		window.addEventListener("hashchange", update);
		return () => {
			window.removeEventListener("scroll", update);
			window.removeEventListener("resize", update);
			window.removeEventListener("hashchange", update);
		};
	}, [sections]);

	return (
		<nav aria-label="Table of contents" className="hidden lg:block">
			<p
				aria-hidden="true"
				data-glow="near"
				className={`${textGlow.text} mb-3 w-fit text-sm font-semibold text-text-muted`}
			>
				Contents
			</p>
			<ul data-glow className={`${glow.rail} max-w-60 border-l border-border`}>
				{sections.map(
					({ id, title }) =>
						title && (
							<li key={id}>
								<a
									href={`#${id}`}
									data-glow
									onClick={(event) => handleClick(event, id)}
									aria-current={id === activeId ? "location" : undefined}
									className={`${glow.glow} ${textGlow.group} ${styles.entry} -ml-px flex min-h-10 items-center rounded-r-md border-l-2 border-transparent pl-4 text-sm font-medium text-text-muted hover:text-text aria-[current]:border-accent aria-[current]:bg-accent/10 aria-[current]:text-text`}
								>
									<span data-glow className={textGlow.text}>
										{title}
									</span>
								</a>
							</li>
						),
				)}
			</ul>
		</nav>
	);
}
