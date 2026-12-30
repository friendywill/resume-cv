import { TableOfContents } from "#/components/cv/TableOfContents";
import { TechStack } from "#/components/cv/TechStack";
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
			className={`${glow.dividerBottom} no-print relative border-b border-border pt-20 lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:gap-8 lg:overflow-y-auto lg:border-b-0 lg:-mx-3 lg:px-3 lg:py-20 lg:before:hidden short:gap-5 short:pt-12 short:pb-6`}
		>
			<div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between lg:flex-col lg:items-start short:gap-5">
				<div>
					<h1
						data-glow="near"
						className={`${textGlow.text} text-5xl font-bold tracking-tight text-balance md:text-6xl lg:text-5xl short:text-4xl`}
					>
						{resumeName}
					</h1>
					<p
						data-glow="near"
						className={`${textGlow.text} mt-3 text-lg text-text-muted short:mt-1 short:text-base`}
					>
						{resumeTitle}
					</p>
				</div>
				<div className="flex shrink-0 gap-3">
					<a
						href={downloads.pdf.href}
						data-glow
						download={downloads.pdf.fileName}
						className={`${buttonClass} ${glow.primaryButton} border-accent bg-accent text-on-accent hover:border-accent-hover hover:bg-accent-hover`}
					>
						<GlowIcon Icon={DownloadIcon} />
						<span data-glow className={textGlow.text}>
							Download PDF
						</span>
					</a>
					<a
						href={downloads.markdown.href}
						data-glow
						download={downloads.markdown.fileName}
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
			<TechStack />
			<nav
				aria-label="Contact"
				data-glow
				className={`${glow.divider} relative mt-8 border-t border-border py-2 md:mt-10 lg:mt-auto lg:border-t-0 lg:py-0 lg:before:hidden`}
			>
        <p
          aria-hidden="true"
          data-glow="near"
          className={`${textGlow.text} mb-3 w-fit text-sm font-semibold text-text-muted short:mb-2`}
        >
          Contact Details / Socials
        </p>
				<ul className="flex flex-col sm:flex-row sm:flex-wrap sm:gap-x-8 lg:flex-col">
					{contactLinks.map(({ label, href, Icon }) => {
						const isExternal = href.startsWith("http");

						return (
							<li key={href}>
								<a
									href={href}
									data-glow="near"
									className={`${textGlow.group} group flex min-h-11 w-fit items-center gap-2.5 text-sm font-medium lg:min-h-9 short:min-h-7`}
									rel={isExternal ? "noopener noreferrer" : undefined}
									target={isExternal ? "_blank" : undefined}
								>
									<GlowIcon Icon={Icon} />
									<span
										data-glow
										className={`${textGlow.text} relative after:absolute after:inset-x-0 after:bottom-0 after:origin-left after:scale-x-0 after:border-b after:border-accent after:transition-transform after:duration-200 after:ease-out group-hover:after:scale-x-100 group-focus-visible:after:scale-x-100 motion-reduce:after:transition-none`}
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
