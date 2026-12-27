import { DownloadIcon } from "#/components/icons/download";
import { contactLinks, downloads, resumeName, resumeTitle } from "#/lib/resume";

const buttonClass =
	"inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-md border px-4 text-sm font-semibold whitespace-nowrap transition-colors sm:flex-none";

export function CvHeader() {
	return (
		<header className="no-print border-b border-border bg-surface">
			<div className="mx-auto max-w-5xl px-6 pt-12 md:pt-16">
				<div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
					<div>
						<h1 className="text-5xl font-bold tracking-tight text-balance md:text-6xl">
							{resumeName}
						</h1>
						<p className="mt-3 text-lg text-text-muted">{resumeTitle}</p>
					</div>
					<div className="flex shrink-0 gap-3">
						<a
							href={downloads.pdf}
							download
							className={`${buttonClass} border-accent bg-accent text-on-accent hover:border-accent-hover hover:bg-accent-hover`}
						>
							<DownloadIcon size={16} aria-hidden="true" />
							Download PDF
						</a>
						<a
							href={downloads.markdown}
							download
							aria-label="Download Markdown"
							className={`${buttonClass} border-control hover:border-accent hover:text-accent`}
						>
							Markdown
						</a>
					</div>
				</div>
				<nav
					aria-label="Contact"
					className="mt-8 border-t border-border py-2 md:mt-10"
				>
					<ul className="flex flex-col sm:flex-row sm:flex-wrap sm:gap-x-8">
						{contactLinks.map(({ label, href, Icon }) => {
							const isExternal = href.startsWith("http");

							return (
								<li key={href}>
									<a
										href={href}
										className="group flex min-h-11 items-center gap-2.5 text-sm font-medium transition-colors hover:text-accent"
										rel={isExternal ? "noopener noreferrer" : undefined}
										target={isExternal ? "_blank" : undefined}
									>
										<Icon
											size={16}
											aria-hidden="true"
											className="shrink-0 text-accent"
										/>
										<span className="underline-offset-4 group-hover:underline">
											{label}
										</span>
									</a>
								</li>
							);
						})}
					</ul>
				</nav>
			</div>
		</header>
	);
}
