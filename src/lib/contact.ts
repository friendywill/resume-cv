// Icon-free so that the build-time PDF generator can import it without React.
export const resumeName = "William Friend";
export const resumeTitle =
	"DevOps Engineer | Systems Administrator | Software Engineer";

// Site-relative links do not work in downloaded files, so the PDF and markdown
// downloads make them absolute using this origin. The website itself keeps using local routes.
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

export const contactDetails = [email, github, linkedIn];
