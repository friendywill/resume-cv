import { SiGithub, SiProtonmail } from "@icons-pack/react-simple-icons";

import { LinkedInIcon } from "#/components/icons/linkedin";
import { email, github, linkedIn, resumeName } from "#/lib/contact";
import type { CustomIconType } from "#/types/icon";

export { resumeName, resumeTitle } from "#/lib/contact";

export type ContactLink = {
	label: string;
	href: string;
	Icon: CustomIconType;
};

export const contactLinks: ContactLink[] = [
	{ ...email, Icon: SiProtonmail },
	{ ...github, Icon: SiGithub },
	{ ...linkedIn, Icon: LinkedInIcon },
];

const downloadName = `Resume, ${resumeName}`;

export const downloads = {
	pdf: { href: "/resume.pdf", fileName: `${downloadName}.pdf` },
	markdown: { href: "/RESUME.md", fileName: `${downloadName}.md` },
};
