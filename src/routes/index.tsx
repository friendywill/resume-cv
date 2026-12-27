import { createFileRoute } from "@tanstack/react-router";
import { CvHeader } from "#/components/cv/CvHeader";
import { CvSection } from "#/components/cv/CvSection";
import { parseResumeSections } from "#/lib/resumeSections";
import resumeRaw from "../../RESUME.md?raw";

const sections = parseResumeSections(resumeRaw);

export const Route = createFileRoute("/")({
	component: CvPage,
});

function CvPage() {
	return (
		<>
			<CvHeader />
			<main className="mx-auto max-w-5xl px-6 pb-12">
				{sections.map((section) => (
					<CvSection key={section.title} section={section} />
				))}
			</main>
		</>
	);
}
