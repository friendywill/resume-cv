import { TableOfContents } from "#/components/cv/TableOfContents";
import { DownloadIcon } from "#/components/icons/download";
import glow from "#/components/ui/Glow.module.css";
import { GlowIcon } from "#/components/ui/GlowIcon";
import textGlow from "#/components/ui/TextGlow.module.css";
import { contactLinks, downloads, resumeName, resumeTitle } from "#/lib/resume";
import type { ResumeSection } from "#/types/resume";

const buttonClass = `${glow.glow} ${glow.button} ${textGlow.group} inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-md border px-4 text-sm font-semibold whitespace-nowrap transition-colors sm:flex-none`;

type CvHeaderProps = {
	sections: ResumeSection[];
};

export function CvHeader({ sections }: CvHeaderProps) {
	return (
		<header
			data-glow
			className={`${glow.dividerBottom} no-print relative border-b border-border pt-12 md:pt-16 lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:gap-8 lg:overflow-y-auto lg:border-b-0 lg:-mx-3 lg:px-3 lg:py-20 lg:before:hidden`}
		>
			<div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between lg:flex-col lg:items-start">
				<div>
					<h1
						data-glow="near"
						className={`${textGlow.text} text-5xl font-bold tracking-tight text-balance md:text-6xl lg:text-5xl`}
					>
						{resumeName}
					</h1>
					<p
						data-glow="near"
						className={`${textGlow.text} mt-3 text-lg text-text-muted`}
					>
						{resumeTitle}
					</p>
				</div>
				<div className="flex shrink-0 gap-3">
					<a
						href={downloads.pdf}
						data-glow
						download
						className={`${buttonClass} ${glow.primaryButton} border-accent bg-accent text-on-accent hover:border-accent-hover hover:bg-accent-hover`}
					>
						<GlowIcon Icon={DownloadIcon} />
						<span data-glow className={textGlow.text}>
							Download PDF
						</span>
					</a>
					<a
						href={downloads.markdown}
						data-glow
						download
						aria-label="Download Markdown"
						className={`${buttonClass} border-control hover:border-accent`}
					>
						<span data-glow className={textGlow.text}>
							Markdown
						</span>
					</a>
				</div>
			</div>
			<TableOfContents sections={sections} />
			<nav
				aria-label="Contact"
				data-glow
				className={`${glow.divider} relative mt-8 border-t border-border py-2 md:mt-10 lg:mt-auto lg:border-t-0 lg:py-0 lg:before:hidden`}
			>
				<ul className="flex flex-col sm:flex-row sm:flex-wrap sm:gap-x-8 lg:flex-col">
					{contactLinks.map(({ label, href, Icon }) => {
						const isExternal = href.startsWith("http");

						return (
							<li key={href}>
								<a
									href={href}
									data-glow="near"
									className={`${textGlow.group} group flex min-h-11 w-fit items-center gap-2.5 text-sm font-medium lg:min-h-9`}
									rel={isExternal ? "noopener noreferrer" : undefined}
									target={isExternal ? "_blank" : undefined}
								>
									<GlowIcon Icon={Icon} />
									<span
										data-glow
										className={`${textGlow.text} decoration-accent underline-offset-4 group-hover:underline`}
									>
										{label}
									</span>
								</a>
							</li>
						);
					})}
				</ul>
			</nav>
		</header>
	);
}
