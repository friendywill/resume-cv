import { SiGithub, SiProtonmail } from "@icons-pack/react-simple-icons";

import { LinkedInIcon } from "#/components/icons/linkedin";
import { email, github, linkedIn } from "#/lib/contact";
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

export const downloads = {
	pdf: "/resume.pdf",
	markdown: "/RESUME.md",
};
