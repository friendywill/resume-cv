import { contactDetails, resumeName, resumeTitle, siteOrigin } from "./contact";

/**
 * Adds the job titles and contact links below the name, for the downloadable
 * markdown. They are not in `RESUME.md` itself because the website and the PDF
 * show them in their own headers. Site-relative links are made absolute, as they
 * do not work from a downloaded file.
 */
export function createResumeMarkdown(markdown: string): string {
	const body = markdown
		.replace(/\r\n/g, "\n")
		.replace(/^\s*# .*\n/, "")
		.replace(/\]\(\/(?!\/)/g, `](${siteOrigin}/`)
		.trimStart();
	const links = contactDetails.map(({ label, href }) => `[${label}](${href})`);

	return [`# ${resumeName}`, resumeTitle, links.join(" | "), body].join("\n\n");
}
