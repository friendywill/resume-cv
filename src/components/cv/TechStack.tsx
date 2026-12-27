import { GlowIcon } from "#/components/ui/GlowIcon";
import textGlow from "#/components/ui/TextGlow.module.css";
import { techStack } from "#/lib/techStack";
import styles from "./TechStack.module.css";

export function TechStack() {
	return (
		<section aria-labelledby="tech-stack" className="mt-8 lg:mt-0">
			<h2
				id="tech-stack"
				data-glow="near"
				className={`${textGlow.text} mb-3 w-fit text-sm font-semibold text-text-muted short:mb-2`}
			>
				Tech stack
			</h2>
			<ul
				data-glow="near"
				className={`${styles.icons} flex max-w-72 flex-wrap gap-4 lg:grid lg:max-w-92 lg:grid-cols-11 lg:gap-x-0 short:gap-y-3`}
			>
				{techStack.map(({ name, Icon }) => (
					<li key={name}>
						<GlowIcon Icon={Icon} size={22} title={name} />
						<span className="sr-only">{name}</span>
					</li>
				))}
			</ul>
		</section>
	);
}
