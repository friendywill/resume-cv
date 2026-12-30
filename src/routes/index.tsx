import { createFileRoute } from "@tanstack/react-router";
import { CvHeader } from "#/components/cv/CvHeader";
import { CvSection } from "#/components/cv/CvSection";
import { MobileContents } from "#/components/cv/MobileContents";
import { Spotlight } from "#/components/ui/Spotlight";
import { parseResumeSections } from "#/lib/resumeSections";
import resumeRaw from "../../RESUME.md?raw";

const sections = parseResumeSections(resumeRaw);

export const Route = createFileRoute("/")({
	component: CvPage,
});

function CvPage() {
	return (
		<>
			<Spotlight />
			<MobileContents sections={sections} />
			<div className="relative mx-auto max-w-6xl px-6 md:px-12 lg:grid lg:grid-cols-[2fr_3fr] lg:gap-16">
				<CvHeader sections={sections} />
				<main className="min-w-0 pb-12 lg:py-20 short:pt-12 short:pb-6">
					{sections.map((section) => (
						<CvSection key={section.id} section={section} />
					))}
				</main>
			</div>
		</>
	);
}
