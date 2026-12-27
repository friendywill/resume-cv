// Icon-free so that the build-time PDF generator can import it without React.
export const resumeName = "William Friend";
export const resumeTitle =
	"IT Support Officer & System Administrator | Software Engineer";

// PDF readers cannot resolve site-relative links, so the PDF makes them
// absolute using this origin. The website itself keeps using local routes.
export const siteOrigin = "https://will.friendy.dev";

export const email = {
	label: "will@friendy.dev",
	href: "mailto:will@friendy.dev",
};

export const github = {
	label: "github.com/friendywill",
	href: "https://github.com/friendywill",
};

export const linkedIn = {
	label: "linkedin.com/in/friendywill",
	href: "https://www.linkedin.com/in/friendywill/",
};
