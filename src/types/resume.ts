export type ResumeSection = {
	/** Unique within the page, for linking to the section. */
	id: string;
	/** Null for content that comes before the first section heading. */
	title: string | null;
	html: string;
};
