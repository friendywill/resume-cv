import glow from "#/components/ui/Glow.module.css";
import textGlow from "#/components/ui/TextGlow.module.css";
import type { ResumeSection } from "#/types/resume";

type CvSectionProps = {
	section: ResumeSection;
};

export function CvSection({ section }: CvSectionProps) {
	const headingId = `${section.id}-heading`;

	return (
		<section
			id={section.id}
			data-glow
			data-glow-content
			aria-labelledby={section.title ? headingId : undefined}
			className={`${textGlow.content} ${glow.divider} relative scroll-mt-10 border-t border-border py-10 first:border-t-0 md:py-14 lg:scroll-mt-6 lg:first:pt-0 short:first:scroll-mt-12`}
		>
			{section.title && (
				<h2
					id={headingId}
					className="mb-5 text-2xl font-bold tracking-tight text-balance"
				>
					{section.title}
				</h2>
			)}
			<div
				className="prose prose-slate max-w-[68ch] dark:prose-invert prose-a:font-medium prose-a:text-accent prose-a:underline-offset-4 prose-li:marker:text-accent [&_li>p]:my-0! [&>:first-child]:mt-0 [&>ul:first-child>li:first-child]:mt-0 [&>:last-child]:mb-0"
				// biome-ignore lint/security/noDangerouslySetInnerHtml: built from RESUME.md
				dangerouslySetInnerHTML={{ __html: section.html }}
			/>
		</section>
	);
}
