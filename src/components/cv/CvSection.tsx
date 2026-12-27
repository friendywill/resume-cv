import { useId } from "react";

import type { ResumeSection } from "#/types/resume";

type CvSectionProps = {
	section: ResumeSection;
};

export function CvSection({ section }: CvSectionProps) {
	const headingId = useId();

	return (
		<section
			aria-labelledby={section.title ? headingId : undefined}
			className="grid gap-x-12 gap-y-4 border-t border-border py-10 first:border-t-0 md:grid-cols-[12rem_minmax(0,1fr)] md:py-14"
		>
			{section.title && (
				<h2
					id={headingId}
					className="self-start text-2xl font-bold tracking-tight text-balance md:sticky md:top-10 md:text-xl md:leading-7"
				>
					{section.title}
				</h2>
			)}
			<div
				className="prose prose-slate max-w-[68ch] dark:prose-invert prose-a:font-medium prose-a:text-accent prose-a:underline-offset-4 prose-li:marker:text-accent md:col-start-2 [&_li>p]:my-0! [&>:first-child]:mt-0 [&>ul:first-child>li:first-child]:mt-0 [&>:last-child]:mb-0"
				// biome-ignore lint/security/noDangerouslySetInnerHtml: built from RESUME.md
				dangerouslySetInnerHTML={{ __html: section.html }}
			/>
		</section>
	);
}
