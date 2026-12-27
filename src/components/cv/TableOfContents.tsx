import { ContentsList } from "#/components/cv/ContentsList";
import textGlow from "#/components/ui/TextGlow.module.css";
import type { ResumeSection } from "#/types/resume";

type TableOfContentsProps = {
	sections: ResumeSection[];
};

/** Shown beside the resume on desktop. MobileContents replaces it on mobile. */
export function TableOfContents({ sections }: TableOfContentsProps) {
	return (
		<nav
			aria-label="Table of contents"
			className="hidden w-full max-w-60 lg:block"
		>
			<p
				aria-hidden="true"
				data-glow="near"
				className={`${textGlow.text} mb-3 w-fit text-sm font-semibold text-text-muted short:mb-2`}
			>
				Contents
			</p>
			<ContentsList sections={sections} />
		</nav>
	);
}
