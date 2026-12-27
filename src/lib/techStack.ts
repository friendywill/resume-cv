import {
	SiCplusplus,
	SiDigitalocean,
	SiDocker,
	SiGit,
	SiGooglecloud,
	SiGrafana,
	SiKubernetes,
	SiLinux,
	SiNextdotjs,
	SiPangolin,
	SiPrisma,
	SiPrometheus,
	SiPython,
	SiReact,
	SiTailscale,
	SiTypescript,
} from "@icons-pack/react-simple-icons";

import { AwsIcon } from "#/components/icons/aws";
import { AzureIcon } from "#/components/icons/azure";
import { AzureDevOpsIcon } from "#/components/icons/azure-devops";
import { HyperVIcon } from "#/components/icons/hyper-v";
import { LokiIcon } from "#/components/icons/loki";
import { NetBirdIcon } from "#/components/icons/netbird";
import type { CustomIconType } from "#/types/icon";

export type Technology = {
	name: string;
	Icon: CustomIconType;
};

export const techStack: Technology[] = [
	{ name: "Kubernetes", Icon: SiKubernetes },
	{ name: "Azure DevOps", Icon: AzureDevOpsIcon },
	{ name: "DigitalOcean", Icon: SiDigitalocean },
	{ name: "Azure", Icon: AzureIcon },
	{ name: "Linux", Icon: SiLinux },
	{ name: "Git", Icon: SiGit },
	{ name: "Python", Icon: SiPython },
	{ name: "Docker", Icon: SiDocker },
	{ name: "Hyper-V", Icon: HyperVIcon },
	{ name: "AWS", Icon: AwsIcon },
	{ name: "Google Cloud", Icon: SiGooglecloud },
	{ name: "TypeScript", Icon: SiTypescript },
	{ name: "React", Icon: SiReact },
	{ name: "Next.js", Icon: SiNextdotjs },
	{ name: "Prisma", Icon: SiPrisma },
	{ name: "C++", Icon: SiCplusplus },
	{ name: "Grafana", Icon: SiGrafana },
	// Alertmanager has no logo of its own, it uses the one from Prometheus.
	{ name: "Prometheus and Alertmanager", Icon: SiPrometheus },
	{ name: "Loki", Icon: LokiIcon },
	{ name: "Tailscale", Icon: SiTailscale },
	{ name: "NetBird", Icon: NetBirdIcon },
	{ name: "Pangolin", Icon: SiPangolin },
];
